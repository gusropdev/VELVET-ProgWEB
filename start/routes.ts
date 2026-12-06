/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

router.get('/', async ({ auth, response }) => {
  const user = auth.user

  if (user) {
    await user.load('profile')

    if (user.profile) {
      return response.redirect().toRoute('dashboard')
    }
  }

  return response.redirect().toRoute('videos.index')
}).as('home')

router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create']).as('new_account.create')
    router.post('signup', [controllers.NewAccount, 'store']).as('new_account.store')

    router.get('login', [controllers.Session, 'create']).as('session.create')
    router.post('login', [controllers.Session, 'store']).as('session.store')
  })
  .use(middleware.guest())

router
  .group(() => {
    router.get('/dashboard', [controllers.Dashboard, 'index']).as('dashboard')
    router.post('logout', [controllers.Session, 'destroy']).as('session.destroy')

    router.get('/profiles/create', [controllers.ProfessionalProfiles, 'create']).as('profiles.create')
    router.post('/profiles', [controllers.ProfessionalProfiles, 'store']).as('profiles.store')
    router.get('/me/edit', [controllers.ProfessionalProfiles, 'edit']).as('profiles.edit')
    router.patch('/me', [controllers.ProfessionalProfiles, 'update']).as('profiles.update')
  })
  .use(middleware.auth())

router
  .group(() => {
    router.get('/videos/create', [controllers.Videos, 'create']).as('videos.create')
    router.post('/videos', [controllers.Videos, 'store']).as('videos.store')
    router.delete('/me/videos/:id', [controllers.Videos, 'destroy']).as('videos.destroy')
    router
      .get('/me/videos/:id/:tipo', [controllers.Videos, 'midiaPrivada'])
      .as('videos.midiaPrivada')
  })
  .use(middleware.auth())

router.get('/videos', [controllers.Videos, 'index']).as('videos.index')
router.get('/videos/:id', [controllers.Videos, 'show']).as('videos.show')
router
  .get('/videos/:id/midia/:tipo', [controllers.Videos, 'midiaPublica'])
  .as('videos.midiaPublica')
router.get('/profiles/:id', [controllers.ProfessionalProfiles, 'show']).as('profiles.show')

router
  .group(() => {
    router.get('/bo/users', [controllers.BoUsers, 'index']).as('bo.users.index')
    router.post('/bo/profiles/:id/avaliar', [controllers.BoUsers, 'avaliarPerfil']).as('bo.profiles.avaliar')
    router.get('/bo/videos', [controllers.BoVideos, 'index']).as('bo.videos.index')
    router.post('/bo/videos/:id/aprovar', [controllers.BoVideos, 'aprovar']).as('bo.videos.aprovar')
  })
  .use(middleware.auth())
  .use(middleware.admin())
