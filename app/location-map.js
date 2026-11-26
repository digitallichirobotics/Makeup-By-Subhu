const location = 'Puri, Odisha 752001';
const mapQuery = encodeURIComponent(location + ', India');

export default function LocationMap() {
  return (
    <div className="location-map">
      <div className="location-map-heading">
        <h3>{location}</h3>
        <a
          className="textlink"
          href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps
        </a>
      </div>
      <iframe
        title={`Area map of ${location}`}
        src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
