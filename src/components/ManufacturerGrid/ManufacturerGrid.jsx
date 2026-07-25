import ResultsHeader from '../ResultsHeader/ResultsHeader';
import SectionTitle from '../SectionTitle/SectionTitle';
import ManufacturerCard from '../ManufacturerCard/ManufacturerCard';
import VehicleCard from '../VehicleCard/VehicleCard';
import styles from './ManufacturerGrid.module.css';

export default function ManufacturerGrid({ manufacturers, provider }) {
  if (!manufacturers || manufacturers.length === 0) {
    return null;
  }

  const isCarVector = provider === 'carvector';
  const title = isCarVector ? 'Browse Vehicles' : 'Browse Manufacturers';
  const subtitle = isCarVector
    ? 'Premium vehicle data with images, specs, and recalls'
    : 'Comprehensive automotive brand database';

  return (
    <section className={styles.section}>
      <SectionTitle title={title} subtitle={subtitle} />
      <ResultsHeader count={manufacturers.length} label={isCarVector ? 'vehicles' : 'manufacturers'} />
      <div className={`${styles.grid} ${isCarVector ? styles.gridVehicles : ''}`}>
        {manufacturers.map((m, i) =>
          isCarVector ? (
            <VehicleCard key={m.id || m.codigo} vehicle={m} index={i} />
          ) : (
            <ManufacturerCard key={m.codigo} manufacturer={m} index={i} />
          )
        )}
      </div>
    </section>
  );
}
