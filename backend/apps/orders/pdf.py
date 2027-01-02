from io import BytesIO
from reportlab.pdfgen import canvas


def render_invoice_pdf(bill_data):
    buffer = BytesIO()
    p = canvas.Canvas(buffer)

    y = 800

    # অর্ডার ও কাস্টমারের তথ্য
    order_number = bill_data.get("order_number") or "N/A"
    customer = bill_data.get("customer") or "Guest"
    status = bill_data.get("status") or "PENDING"
    created_at = bill_data.get("created_at") or ""

    p.drawString(50, y, f"Invoice / Order: {order_number}")
    y -= 22
    p.drawString(50, y, f"Customer: {customer}")
    y -= 20
    p.drawString(50, y, f"Status: {status}")
    y -= 20
    if created_at:
        p.drawString(50, y, f"Date: {created_at}")
        y -= 26
    else:
        y -= 10

    # খাবারের তালিকা
    p.drawString(50, y, "Items:")
    y -= 20

    items = bill_data.get("items") or []
    if not items:
        p.drawString(60, y, "No items")
        y -= 20
    else:
        for item in items:
            name = item.get("food_name", "")
            qty = item.get("quantity", 0)
            unit_price = item.get("unit_price", "0")
            subtotal = item.get("subtotal", "0")

            line = f"- {name} | Qty: {qty} | Price: {unit_price} | Subtotal: {subtotal}"
            p.drawString(60, y, line)
            y -= 18

            # পাতা শেষ হয়ে গেলে নতুন পাতা শুরু করবে
            if y < 100:
                p.showPage()
                y = 800

    y -= 10

    # পেমেন্টের তথ্য (payment না থাকলে বা None হলেও ক্র্যাশ করবে না)
    payment = bill_data.get("payment") or {}
    method = payment.get("method", "N/A")
    pay_status = payment.get("status", "N/A")
    pay_amount = payment.get("amount", bill_data.get("total_amount", "0"))

    p.drawString(50, y, f"Payment: {method} ({pay_status}) - {pay_amount}")
    y -= 22

    # মোট টাকা
    total_amount = bill_data.get("total_amount", "0")
    p.drawString(50, y, f"Total: {total_amount}")

    p.showPage()
    p.save()
    return buffer.getvalue()