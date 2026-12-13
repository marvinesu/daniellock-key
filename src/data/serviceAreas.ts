type AreaType = 'AdministrativeArea' | 'City' | 'Place';

interface ServiceArea {
  name: string;
  type: AreaType;
  zip?: string;
}

interface ServiceAreaGroup {
  id: string;
  title: string;
  areas: readonly ServiceArea[];
}

export const serviceAreaGroups: readonly ServiceAreaGroup[] = [
  {
    id: 'los-angeles',
    title: 'Los Angeles County',
    areas: [
      { name: 'Los Angeles County', type: 'AdministrativeArea' },
      { name: 'Altadena', type: 'Place' },
      { name: 'East Pasadena', zip: '91107', type: 'Place' },
      { name: 'Glendale', type: 'City' },
      { name: 'Hollywood', type: 'Place' },
      { name: 'North Hollywood', type: 'Place' },
      { name: 'Pasadena', type: 'City' },
      { name: 'Sherman Oaks', type: 'Place' },
      { name: 'South Pasadena', zip: '91030', type: 'City' },
      { name: 'Studio City', type: 'Place' },
      { name: 'West Hollywood', type: 'City' },
    ],
  },
  {
    id: 'riverside',
    title: 'Riverside County communities',
    areas: [
      { name: 'French Valley', type: 'Place' },
      { name: 'Lake Elsinore', type: 'City' },
      { name: 'Menifee', type: 'City' },
      { name: 'Moreno Valley', type: 'City' },
      { name: 'Murrieta', type: 'City' },
      { name: 'Perris', type: 'City' },
      { name: 'Riverside', type: 'City' },
      { name: 'Temecula', type: 'City' },
      { name: 'Wildomar', type: 'City' },
    ],
  },
];

export const areaLabel = ({ name, zip }: ServiceArea) => zip ? name + ' ' + zip : name;

export const serviceAreaSchema = serviceAreaGroups.flatMap(({ areas }) =>
  areas.map((area) => ({ '@type': area.type, name: areaLabel(area) }))
);
