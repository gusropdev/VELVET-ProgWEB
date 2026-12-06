import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'profiles.create': { paramsTuple?: []; params?: {} }
    'profiles.store': { paramsTuple?: []; params?: {} }
    'profiles.edit': { paramsTuple?: []; params?: {} }
    'profiles.update': { paramsTuple?: []; params?: {} }
    'videos.create': { paramsTuple?: []; params?: {} }
    'videos.store': { paramsTuple?: []; params?: {} }
    'videos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'videos.midiaPrivada': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'tipo': ParamValue} }
    'videos.index': { paramsTuple?: []; params?: {} }
    'videos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'videos.midiaPublica': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'tipo': ParamValue} }
    'profiles.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bo.users.index': { paramsTuple?: []; params?: {} }
    'bo.profiles.avaliar': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bo.videos.index': { paramsTuple?: []; params?: {} }
    'bo.videos.aprovar': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'profiles.create': { paramsTuple?: []; params?: {} }
    'profiles.edit': { paramsTuple?: []; params?: {} }
    'videos.create': { paramsTuple?: []; params?: {} }
    'videos.midiaPrivada': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'tipo': ParamValue} }
    'videos.index': { paramsTuple?: []; params?: {} }
    'videos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'videos.midiaPublica': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'tipo': ParamValue} }
    'profiles.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bo.users.index': { paramsTuple?: []; params?: {} }
    'bo.videos.index': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'profiles.create': { paramsTuple?: []; params?: {} }
    'profiles.edit': { paramsTuple?: []; params?: {} }
    'videos.create': { paramsTuple?: []; params?: {} }
    'videos.midiaPrivada': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'tipo': ParamValue} }
    'videos.index': { paramsTuple?: []; params?: {} }
    'videos.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'videos.midiaPublica': { paramsTuple: [ParamValue,ParamValue]; params: {'id': ParamValue,'tipo': ParamValue} }
    'profiles.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bo.users.index': { paramsTuple?: []; params?: {} }
    'bo.videos.index': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'profiles.store': { paramsTuple?: []; params?: {} }
    'videos.store': { paramsTuple?: []; params?: {} }
    'bo.profiles.avaliar': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bo.videos.aprovar': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'profiles.update': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'videos.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}