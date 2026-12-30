import ActorDirectory from '@/components/ecosystem/ActorDirectory';
import { MAPPING_ACTORS } from '@/data/ecosystemDirectory';
/** Keeps the old entry point while sharing search, geography and source handling with Green. */
const PeriodicTableStartups = () => <ActorDirectory actors={MAPPING_ACTORS} space="mapping" />;
export default PeriodicTableStartups;
