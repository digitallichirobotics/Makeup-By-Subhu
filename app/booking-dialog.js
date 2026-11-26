export default function BookingDialog({ dialogRef, phone, services }) {
  function book(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      'Hello Makeup By Subhu! I would like to enquire about an appointment.',
      `Name: ${form.get('name')}`,
      `Phone: ${form.get('phone')}`,
      `Service: ${form.get('service')}`,
      `Preferred date: ${form.get('date') || 'Flexible'}`,
      `Notes: ${form.get('notes') || 'None'}`,
    ].join('\n');

    window.open(`https://wa.me/91${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <dialog ref={dialogRef} className="booking-dialog" aria-labelledby="booking-title">
      <div className="booking-dialog-heading">
        <h2 id="booking-title">Book an appointment</h2>
        <button type="button" aria-label="Close booking" onClick={() => dialogRef.current.close()}>×</button>
      </div>
      <form onSubmit={book}>
        <label>Your name<input name="name" required autoComplete="name" placeholder="Full name" autoFocus /></label>
        <label>
          Phone number
          <input name="phone" type="tel" required autoComplete="tel" pattern={String.raw`[+0-9 \(\)\-]{10,16}`} placeholder="Mobile number" />
        </label>
        <label>
          Service
          <select name="service">{services.map(service => <option key={service}>{service}</option>)}</select>
        </label>
        <label>Preferred date<input name="date" type="date" /></label>
        <label className="wide">Anything else?<textarea name="notes" placeholder="Tell us about your occasion" /></label>
        <button className="btn wide" type="submit">Send enquiry on WhatsApp ↗</button>
      </form>
    </dialog>
  );
}
