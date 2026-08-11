const forgotPasswordTemplate = ({ name, otp }) => {
    return `
<div>
<p>Dear,${name}</p>
<p>You've requested to reset your passwrod .Please use following OTP code to  reset your password.</p>
<div style="background:yellow;font-size:20px">
${otp}
</div>
<p>This otp is valid  for 1 hour only . Enter  this otp in the blinkyit website  to proceed with Reset password process.</p>
<br/>
<br>
<p>Thanks</p>
<p>Blinkyit</p>
</div>
 `
}

export default forgotPasswordTemplate