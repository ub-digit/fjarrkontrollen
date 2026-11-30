import Controller from '@ember/controller';
import { action } from '@ember/object';
import { inject as service } from '@ember/service';

export default class PickupLocationsController extends Controller {
  @service toast;

  @action
  async togglePickupLocation(location) {
    if (location.isSaving) {
      return;
    }

    const wasAvailable = location.is_available;
    location.set('is_available', !wasAvailable);

    try {
      await location.save();
    } catch (error) {
      location.set('is_available', wasAvailable);
      this.toast.error(
        'Det gick inte att uppdatera avhämtningsbiblioteket. Försök igen.',
        'Kunde inte spara'
      );
      return;
    }

    this.toast.success('Avhämtningsbiblioteket uppdaterades.', 'Sparad', {
      positionClass: 'toast-top-right',
      showDuration: '300',
      hideDuration: '1000',
      timeOut: '2000',
      extendedTimeOut: '2000',
    });
  }
}
