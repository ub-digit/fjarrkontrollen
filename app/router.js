import EmberRouter from '@ember/routing/router';
import config from 'fjarrkontrollen/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function() {
  this.route('login');
  this.route('admin', { path: '' }, function() {
    this.route('new', { path: 'post/new' });
    this.route('new-batch', { path: 'post/new-batch' });
    this.route('post', { path: 'post/:id'});
    this.route('postscanned', { path: 'postscanned/:id' });
    this.route('settings', { path: 'admin' }, function() {
      this.route('templates', { path: 'templates'});
      this.route('users', {path: 'users'});
      this.route('pickup-locations', { path: 'pickup-locations' });
    });
    this.route('user', { path: 'user' });
  });
});
