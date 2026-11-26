import { useState } from 'react';
import CarArt from './CarArt';

// Real photograph of the car (public/cars/<id>.jpg), Sylndr-style.
// Seed cars ship with a local photo per model; user-submitted listings have
// none, so on error we fall back to the drawn CarArt instead of a broken
// image. Photos are demo images for the graduation presentation.
export default function CarPhoto({ car }) {
  const [failed, setFailed] = useState(false);
  if (failed || !car?.id) return <CarArt hue={car?.hue ?? 210} />;
  return (
    <img
      className="car-photo"
      src={`/cars/${car.id}.jpg`}
      alt={car.name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
