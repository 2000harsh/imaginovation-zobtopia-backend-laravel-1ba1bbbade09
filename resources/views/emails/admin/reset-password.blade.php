<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Reset Your Password - Zobtopia</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
</head>

<body>
    <table border="0" cellpadding="0" cellspacing="0"
        style="background-color: #f6f6f6; font-family: sans-serif; font-size: 14px; line-height: 1.4; margin: 0; padding: 0;">
        <tr>
            <td style="display: block; margin: 0 auto !important; max-width: 580px; padding: 0 10px;">
                <div style="box-sizing: border-box; margin: 0 auto; max-width: 580px; padding: 0 10px;">
                    <!-- Header -->
                    <div style="text-align: center; padding: 20px;">
                        <img src="{{ asset('/images/logo_template.png') }}" alt="Zobtopia Logo" width="184"
                            height="66">
                    </div>

                    <!-- Greeting -->
                    <p style="font-size: 16px; font-weight: 700; color: #2e345d; padding: 15px 0 0;">
                        Hello {{ $notifiable->name ?? 'Admin' }},
                    </p>

                    <!-- Message -->
                    <p style="padding: 10px 0 20px;">
                        We received a request to reset your password. Click the button below to reset it.
                    </p>

                    <!-- Reset Button -->
                    <table style="width: 100%; background: #6FB6F2; border-radius: 3px;">
                        <tr>
                            <td style="padding: 20px;">
                                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                    <tr>
                                        <td align="center">
                                            <a href="{{ $url }}" target="_blank"
                                                style="font-size: 16px; color: #ffffff; background-color: #1481DC; border-radius: 30px; padding: 12px 30px; text-decoration: none; font-weight: bold; display: inline-block;">
                                                Reset Password
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>

                    <!-- Note -->
                    <p style="padding-top: 30px;">
                        If you did not request this password reset, no further action is required.
                    </p>

                    <p style="padding-top: 10px;">This link will expire in 60 minutes.</p>

                    <p style="padding-top: 20px;">Thank you!<br>Zobtopia Team</p>

                    <!-- Footer -->
                    <div style="padding: 20px; text-align: center; opacity: 0.7;">
                        Powered by <a href="#" target="_blank"
                            style="text-decoration: none; color: #000;">Zobtopia</a>.
                    </div>
                </div>
            </td>
        </tr>
    </table>
</body>

</html>
