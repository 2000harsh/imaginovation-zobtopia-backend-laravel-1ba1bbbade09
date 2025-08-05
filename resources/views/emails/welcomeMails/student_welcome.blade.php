<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Welcome to Zobtopia</title>
    <meta name="description" content="">
    <meta name="viewport" content="width=device-width, initial-scale=1">
</head>

<body>
    <table border="0" cellpadding="0" cellspacing="0"
        style="background-color: #ffffff; font-family: sans-serif; -webkit-font-smoothing: antialiased; font-size: 14px; line-height:
        1.4; margin: 0; padding: 0; -ms-text-size-adjust: 100%; -webkit-text-size-adjust: 100%;">
        <div style="display: flex; width: 580px; height: 10px">
            <div style="width: 25%; background-color: #0f7fdb;"></div>
            <div style="width: 25%; background-color: #f17b00;"></div>
            <div style="width: 25%; background-color: #0caa3c;"></div>
            <div style="width: 25%; background-color: #9500f0;"></div>
        </div>
        <tr>
            <td class="container"
                style="display: block; margin: 0 auto !important;  max-width: 580px; padding: 0 10px; width: 580px;">
                <div class="content"
                    style=" box-sizing: border-box; display: block; margin: 0 auto; max-width: 580px; padding: 0 10px;">
                    <div class="header" style="text-align: center; padding: 20px; margin-top: 25px;">
                        <!-- <img src="{{ asset('/images/logo_template.png') }}" alt="" width="184"
                            height="66" style="width:184px; height:66px;"> -->
                             <img id="pyramid-image" style="filter: brightness(0) invert(0); width: 40%;" 
                             src="data:image/png;base64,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" alt="Zobtopia Logo" />
                    </div>
                    <p
                        style="font-family: sans-serif; font-size: 16px; font-weight: normal; margin-top: 28px; font-weight:700; color: #4996ff;">
                        Hello
                        {{ ($student->student_first_name ?? '') . ' ' . ($student->student_last_name ?? '') }},</p>
                    <p
                        style="font-family: sans-serif; font-size: 14px; font-weight: normal; margin-bottom: 20px; ">
                        Your student account has been created successfully. <span style="font-size: 20px;">&#129395;</span></p>
                    <table class="main" style="background: #e5f3ff; border: 2px solid #499ae4; border-radius: 18px; width: 100%;">
                        <tr>
                            <td class="wrapper" style="box-sizing: border-box; padding: 20px;">
                                <table border="0" cellpadding="0" cellspacing="0">
                                    <tr>
                                        <td>
                                            <table border="0" cellpadding="0" cellspacing="0" style=" width: 100%;">

                                                <tr>
                                                    <td>
                                                        <p
                                                            style="font-family: sans-serif; font-size: 16px; font-weight: normal; margin: 0; padding: 0 15px 15px; text-decoration: none; display:inline-block; color:#000;">
                                                            School name:</p>
                                                    </td>
                                                    <td>
                                                        <p
                                                            style="font-family: sans-serif; font-size: 16px; font-weight: normal; margin: 0; padding: 0 15px 15px; color:#000;">
                                                            {{ $student->school->school_name ?? '' }}</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <p
                                                            style="font-family: sans-serif; font-size: 16px; font-weight: normal; margin: 0; padding: 0 15px 15px; text-decoration: none; display:inline-block; color:#000;">
                                                            Grade/Class:</p>
                                                    </td>
                                                    <td>
                                                        <p
                                                            style="font-family: sans-serif; font-size: 16px; font-weight: normal; margin: 0; padding: 0 15px 15px; color:#000;">
                                                             {{ $student->grade->grade_name ?? '' }}{{ $student->classroom->class_name ?? '' }}</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <p
                                                            style="font-family: sans-serif; font-size: 16px; font-weight: normal; margin: 0; padding: 0 15px 15px; text-decoration: none; display:inline-block; color:#000;">
                                                            Email:</p>
                                                    </td>
                                                    <td>
                                                        <p
                                                            style="font-family: sans-serif; font-size: 16px; font-weight: normal; margin: 0; padding: 0 15px 15px; text-decoration: none; display:inline-block; color:#000">
                                                            {{ $student->login_email }}</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <p
                                                            style="font-family: sans-serif; font-size: 16px; font-weight: normal; margin: 0; padding: 0 15px 15px; text-decoration: none; display:inline-block; color:#000;">
                                                            Password:</p>
                                                    </td>
                                                    <td>
                                                        <p
                                                            style="font-family: sans-serif; font-size: 16px; font-weight: normal; margin: 0; padding: 0 15px 15px; text-decoration: none; display:inline-block; color:#000">
                                                            {{ $password }}</p>
                                                    </td>
                                                </tr>
                                                <tr>

                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                    <p><a style="text-decoration: none; color: #4996ff; font-weight: 600;" href="{{ url('/student/login') }}" target="_blank">Click here</a> to visit the student
                        login page.</p>
                    <p style="padding-bottom: 12px;">Please log in and change your password after your first login.</p>
                    <p>Thank you!</p>
                     <p>The Zobtopia Team</p>
                    <div class="footer" style="clear: both; font-size: 16px; text-align: center; width: 100%;opacity: 0.7; background-color: #f5f5f5; padding: 20px 0;">Powered by
                        <a href="#" target="_blank"style="text-decoration: none; display:inline-block; color:#000">Zobtopia</a>
                    </div>
                </div>
            </td>
        </tr>
    </table>
</body>

</html>
