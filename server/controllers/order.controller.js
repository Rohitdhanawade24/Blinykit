import orderModel from "../models/order.model.js";
import userModel from "../models/user.model.js";
import mongoose from "mongoose";
import cartProductModel from '../models/cartproduct.model.js';
import stripe from "../config/stripe.js";

export async function CashOnDeliveryOrderController(request, response) {
    try {
        const userId = request.userId // auth middleware 
        const { list_items, totalAmt, addressId, subTotalAmt } = request.body


        console.log("list_items", list_items)
        console.log("totalAmt", totalAmt)
        console.log("addressId", addressId)
        console.log("subTotalAmt", subTotalAmt)

        const payload = list_items.map(el => {
            return ({
                userId: userId,
                orderId: `ORD-${new mongoose.Types.ObjectId()}`,
                productId: el.productId._id,
                product_details: {
                    name: el.productId.name,
                    image: el.productId.image
                },
                paymentId: "",
                payment_status: "CASH ON DELIVERY",
                delivery_address: addressId,
                subTotalAmt: subTotalAmt,
                totalAmt: totalAmt,
            })
        })

        const generateOrder = await orderModel.insertMany(payload)

        //remove from the cart
        const removeCartItems = await cartProductModel.deleteMany({ userId: userId })

        const updateUser = await userModel.updateOne({ _id: userId }, { shopping_cart: [] })

        return response.json({
            message: "Order Successfull",
            error: false,
            success: true,
            data: generateOrder
        })
    }
    catch (error) {
        return response.status(500).json({
            message: error.message || error,
            success: false,
            error: true
        })
    }
}

export const pricewithDiscount = (price, dis = 1) => {
    const discountAmout = Math.ceil((Number(price) * Number(dis)) / 100)
    const actualPrice = Number(price) - Number(discountAmout)
    return actualPrice
}

export async function PaymentController(request, response) {
    try {
        console.log("Stripe instance:", stripe);  // Debugging log

        const userId = request.userId; // Auth middleware should set this
        const { list_items, totalAmt, addressId, subTotalAmt } = request.body;

        if (!userId) {
            return response.status(400).json({ message: "User ID is required", success: false, error: true });
        }

        const user = await userModel.findById(userId);
        if (!user) {
            return response.status(404).json({ message: "User not found", success: false, error: true });
        }

        const line_items = list_items.map(item => ({
            price_data: {
                currency: 'inr',
                product_data: {
                    name: item.productId.name,
                    images: Array.isArray(item.productId.image) ? item.productId.image : [item.productId.image],
                    metadata: { productId: item.productId._id }
                },
                unit_amount: pricewithDiscount(item.productId.price, item.productId.discount) * 100
            },
            adjustable_quantity: { enabled: true, minimum: 1 },
            quantity: item.quantity
        }));

        const params = {
            submit_type: 'pay',
            mode: 'payment',
            payment_method_types: ['card'],
            customer_email: user.email,
            metadata: { userId, addressId },
            line_items,
            success_url: `${process.env.FRONTEND_URL}/success`,
            cancel_url: `${process.env.FRONTEND_URL}/cancel`
        };

        console.log("Creating Stripe session...");

        const session = await stripe.checkout.sessions.create(params);

        return response.status(200).json(session);
    } catch (error) {
        console.error("PaymentController Error:", error);
        return response.status(500).json({
            message: error.message || "Internal server error",
            error: true,
            success: false
        });
    }
}

const getOrderProductItems = async ({
    lineItems,
    userId,
    addressId,
    paymentId,
    payment_status,
}) => {
    const productList = []

    if (lineItems?.data?.length) {
        for (const item of lineItems.data) {
            const product = await stripe.products.retrieve(item.price.product)

            const paylod = {
                userId: userId,
                orderId: `ORD-${new mongoose.Types.ObjectId()}`,
                productId: product.metadata.productId,
                product_details: {
                    name: product.name,
                    image: product.images
                },
                paymentId: paymentId,
                payment_status: payment_status,
                delivery_address: addressId,
                subTotalAmt: Number(item.amount_total/100),
                totalAmt: Number(item.amount_total / 100),
            }

            productList.push(paylod)
        }
    }

    return productList
}


//https://localhost:8000/api/order/webhook
export async function webhookStripe(request, response) {
    const event = request.body;

    console.log("event",event)
    const endpoinSecret = process.env.STRIPE_ENDPOINT_WEBHOOK_SECRET_KEY

    console.log("event ", event)
    // Handle the event
    switch (event.type) {
        case 'checkout.session.completed':
            const session = event.data.object;
            const lineItems = await stripe.checkout.sessions.listLineItems(session.id)
            const userId = session.metadata.userId
            const orderProduct = await getOrderProductItems({
                lineItems : lineItems,
                userId : userId,
                addressId : session.metadata.addressId,
                paymentId  : session.payment_intent,
                payment_status : session.payment_status,
            })


            const order = await orderModel.insertMany(orderProduct)
            console.log(order)
            if (Boolean(order[0])) {
                const removeCartItems = await userModel.findByIdAndUpdate(userId, {
                    shopping_cart: []
                })

                const removeCartProductDB = await cartProductModel.deleteMany({ userId: userId })
            }
            break;
        default:
            console.log(`Unhandled event type ${event.type}`);
    }

    // Return a response to acknowledge receipt of the event
    response.json({ received: true });

}

export async function getOrderDetailsController(request,response){
    try {
        const userId = request.userId // order id

        const orderlist = await orderModel.find({ userId : userId }).sort({ createdAt : -1 }).populate('delivery_address')

        return response.json({
            message : "order list",
            data : orderlist,
            error : false,
            success : true
        })
    } catch (error) {
        return response.status(500).json({
            message : error.message || error,
            error : true,
            success : false
        })
    }
}