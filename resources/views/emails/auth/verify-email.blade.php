<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Verify your Autofaya Mail email address</title>
</head>
<body style="margin: 0; background: #f7f9fd; color: #181c1f; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background: #f7f9fd; margin: 0; padding: 32px 16px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 520px;">
                    <tr>
                        <td style="padding: 0 0 24px; text-align: center;">
                            <div style="display: inline-block; color: #0041a2; font-size: 14px; font-weight: 600; line-height: 20px;">
                                <span style="display: inline-block; width: 40px; height: 40px; border: 1px solid #c3c6d6; border-radius: 12px; background: #ffffff; color: #0041a2; font-size: 24px; line-height: 40px; vertical-align: middle;">&#9993;</span>
                                <span style="display: inline-block; margin-left: 8px; vertical-align: middle;">Autofaya Mail</span>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td style="background: #ffffff; border: 1px solid #c3c6d6; border-radius: 12px; padding: 32px;">
                            <h1 style="margin: 0 0 12px; color: #181c1f; font-size: 28px; font-weight: 600; line-height: 36px; text-align: center;">Verify your email</h1>
                            <p style="margin: 0 0 28px; color: #424654; font-size: 14px; line-height: 20px; text-align: center;">
                                Hi {{ $user->name }}, confirm this email address to finish setting up {{ $organizationName ? $organizationName.' on ' : '' }}Autofaya Mail.
                            </p>

                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td align="center" style="padding: 0 0 28px;">
                                        <a href="{{ $url }}" style="display: inline-block; background: #0041a2; border-radius: 9999px; color: #ffffff; font-size: 14px; font-weight: 600; line-height: 20px; padding: 14px 24px; text-decoration: none;">Verify email address</a>
                                    </td>
                                </tr>
                            </table>

                            <div style="background: #f2f4f8; border: 1px solid #e0e3e6; border-radius: 8px; padding: 16px;">
                                <p style="margin: 0; color: #424654; font-size: 12px; line-height: 18px;">
                                    This keeps your workspace secure and ensures future business mail notifications reach the right person.
                                </p>
                            </div>

                            <p style="margin: 28px 0 0; color: #737785; font-size: 12px; line-height: 18px;">
                                If the button does not work, copy and paste this link into your browser:
                            </p>
                            <p style="margin: 8px 0 0; color: #0041a2; font-size: 12px; line-height: 18px; word-break: break-all;">
                                <a href="{{ $url }}" style="color: #0041a2;">{{ $url }}</a>
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 20px 0 0; color: #737785; font-size: 12px; line-height: 18px; text-align: center;">
                            made by autofaya.com
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
