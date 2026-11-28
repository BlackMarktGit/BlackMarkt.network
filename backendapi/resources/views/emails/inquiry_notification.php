<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Mandate Inquiry - Black Markt Network</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #070D18; color: #F8F9FA; padding: 24px; margin: 0;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 640px; background-color: #0B1320; border: 1px solid #C9A227; border-radius: 12px; overflow: hidden; padding: 32px;">
        <tr>
            <td style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 20px;">
                <span style="color: #C9A227; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; font-family: monospace;">Black Markt Network Consultancy</span>
                <h2 style="color: #FFFFFF; margin: 8px 0 0 0; font-size: 20px; font-weight: 600;">New Strategic Mandate Inquiry</h2>
            </td>
        </tr>
        <tr>
            <td style="padding-top: 24px;">
                <table width="100%" cellpadding="6" cellspacing="0" style="font-size: 14px; color: #CBD5E1;">
                    <tr>
                        <td width="35%" style="color: #94A3B8; font-weight: 500;">Principal / Contact:</td>
                        <td width="65%" style="color: #FFFFFF; font-weight: 600;">{{ $inquiry->name }}</td>
                    </tr>
                    <tr>
                        <td style="color: #94A3B8; font-weight: 500;">Corporate Email:</td>
                        <td><a href="mailto:{{ $inquiry->email }}" style="color: #C9A227; text-decoration: none;">{{ $inquiry->email }}</a></td>
                    </tr>
                    <tr>
                        <td style="color: #94A3B8; font-weight: 500;">Telephone Desk:</td>
                        <td style="color: #FFFFFF;">{{ $inquiry->phone ?: 'Not provided' }}</td>
                    </tr>
                    <tr>
                        <td style="color: #94A3B8; font-weight: 500;">Organisation & Role:</td>
                        <td style="color: #FFFFFF;">{{ $inquiry->organization ?: 'Confidential' }}</td>
                    </tr>
                    <tr>
                        <td style="color: #94A3B8; font-weight: 500;">Mandate Scope:</td>
                        <td style="color: #FFFFFF;">{{ $inquiry->mandate_type ?: 'General Advisory' }}</td>
                    </tr>
                    <tr>
                        <td style="color: #94A3B8; font-weight: 500;">Capital Requirement:</td>
                        <td style="color: #C9A227; font-weight: 600;">{{ $inquiry->capital_range ?: 'Unspecified' }}</td>
                    </tr>
                </table>

                <div style="margin-top: 24px; padding: 16px; background-color: #070D18; border-left: 3px solid #C9A227; border-radius: 4px;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #94A3B8; letter-spacing: 1px; margin-bottom: 6px;">Mandate Overview / Objective:</div>
                    <div style="font-size: 14px; line-height: 1.6; color: #F1F5F9; white-space: pre-wrap;">{{ $inquiry->message }}</div>
                </div>

                <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.1); font-size: 12px; color: #64748B;">
                    <span>Received via Black Markt Network Gateway &bull; Ref #{{ $inquiry->id }}</span>
                </div>
            </td>
        </tr>
    </table>
</body>
</html>
