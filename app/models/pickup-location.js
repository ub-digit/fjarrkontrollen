import Model, { attr } from '@ember-data/model';

export default Model.extend({
  label: attr('string'),
  nameSv: attr('string'),
  is_active: attr('boolean'),
  is_available: attr('boolean')
});
