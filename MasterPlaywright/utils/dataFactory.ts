import { faker } from '@faker-js/faker';

/** Returns faker data that suits a field, based on its type/name/placeholder/label hints. */
export function fakeValueFor(hint: string, type = 'text'): string {
  const h = `${hint} ${type}`.toLowerCase();
  if (h.includes('email')) return faker.internet.email();
  if (h.includes('password')) return faker.internet.password({ length: 12 });
  if (h.includes('phone') || h.includes('mobile') || type === 'tel') return faker.string.numeric(10);
  if (h.includes('first')) return faker.person.firstName();
  if (h.includes('last')) return faker.person.lastName();
  if (h.includes('user')) return faker.internet.username();
  if (h.includes('name')) return faker.person.fullName();
  if (h.includes('city')) return faker.location.city();
  if (h.includes('zip') || h.includes('postal')) return faker.location.zipCode();
  if (h.includes('address')) return faker.location.streetAddress();
  if (h.includes('url') || h.includes('website') || type === 'url') return faker.internet.url();
  if (type === 'number') return faker.number.int({ min: 1, max: 999 }).toString();
  if (h.includes('message') || h.includes('comment') || h.includes('textarea')) return faker.lorem.sentence();
  return faker.lorem.words(2);
}
