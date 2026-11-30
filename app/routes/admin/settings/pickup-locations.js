import Route from '@ember/routing/route';
import RSVP from 'rsvp';
import { inject } from '@ember/service';
import ResetScroll from '../../../mixins/reset-scroll';

export default Route.extend(ResetScroll, {
  session: inject('session'),

  beforeModel(transition) {
    this.session.requireAuthentication(transition, 'login');
  },

  model() {
    return RSVP.hash({
      pickupLocations: this.store.findAll('pickup-location'),
    });
  },

  setupController(controller, model) {
    controller.set('pickupLocations', model.pickupLocations);
  },

  actions: {
    refreshRoute() {
      this.refresh();
    },
  },
});
