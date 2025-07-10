import { ref } from 'vue';

/**
 * @file State configuration for appStore store
 * @typedef {Object} StoreState
 * @property {import('vue').Ref} clients - Clients collection state
 * @property {import('vue').Ref} clientsubmissions - Clientsubmissions collection state
 * @property {import('vue').Ref} recentactivity - Recentactivity collection state
 * @property {import('vue').Ref} payments - Payments collection state
 * @property {import('vue').Ref} currentUser - Currently authenticated user
 * @property {import('vue').Ref} recentActivity - Recent user activity logs
 * @property {import('vue').Ref} loading - Global loading state
 * @property {import('vue').Ref} error - Error message
 */
  
export default function useAppStoreState() {
  return {
  /** 
   * Clients collection state
   * @type {import('vue').Ref<{
   *   items: Array<Object>,
   *   lastVisible: import('firebase/firestore').DocumentSnapshot|null,
   *   hasMore: boolean,
   *   filters: Object,
   *   orderBy: {field: string, direction: 'asc'|'desc'},
   *   pageSize: number,
   *   total: number,
   *   search: {
   *     term: string,
   *     field: string,
   *     results: Array<Object>,
   *     isActive: boolean
   *   }
   * }>}
   */
  clients: ref({
    items: [],
    lastVisible: null,
    hasMore: true,
    filters: {},
    orderBy: { field: 'createdAt', direction: 'desc' },
    pageSize: 10,
    clientsItems: [],
    total: 0,
    search: {
      term: '',
      field: 'name',
      results: [],
      isActive: false
    }
  }),

  /** 
   * Clientsubmissions collection state
   * @type {import('vue').Ref<{
   *   items: Array<Object>,
   *   lastVisible: import('firebase/firestore').DocumentSnapshot|null,
   *   hasMore: boolean,
   *   filters: Object,
   *   orderBy: {field: string, direction: 'asc'|'desc'},
   *   pageSize: number,
   *   total: number,
   *   search: {
   *     term: string,
   *     field: string,
   *     results: Array<Object>,
   *     isActive: boolean
   *   }
   * }>}
   */
  clientsubmissions: ref({
    items: [],
    lastVisible: null,
    hasMore: true,
    filters: {},
    orderBy: { field: 'createdAt', direction: 'desc' },
    pageSize: 10,
    total: 0,
    clientsItems: [],
    search: {
      term: '',
      field: 'name',
      results: [],
      isActive: false
    }
  }),

  /** 
   * Recentactivity collection state
   * @type {import('vue').Ref<{
   *   items: Array<Object>,
   *   lastVisible: import('firebase/firestore').DocumentSnapshot|null,
   *   hasMore: boolean,
   *   filters: Object,
   *   orderBy: {field: string, direction: 'asc'|'desc'},
   *   pageSize: number,
   *   total: number,
   *   search: {
   *     term: string,
   *     field: string,
   *     results: Array<Object>,
   *     isActive: boolean
   *   }
   * }>}
   */
  recentactivity: ref({
    items: [],
    lastVisible: null,
    hasMore: true,
    filters: {},
    orderBy: { field: 'createdAt', direction: 'desc' },
    pageSize: 10,
    clientsItems: [],
    total: 0,
    search: {
      term: '',
      field: 'name',
      results: [],
      isActive: false
    }
  }),

  /** 
   * Testmonials collection state
   * @type {import('vue').Ref<{
   *   items: Array<Object>,
   *   lastVisible: import('firebase/firestore').DocumentSnapshot|null,
   *   hasMore: boolean,
   *   filters: Object,
   *   orderBy: {field: string, direction: 'asc'|'desc'},
   *   pageSize: number,
   *   total: number,
   *   search: {
   *     term: string,
   *     field: string,
   *     results: Array<Object>,
   *     isActive: boolean
   *   }
   * }>}
   */
  testmonials: ref({
    items: [],
    lastVisible: null,
    hasMore: true,
    filters: {},
    orderBy: { field: 'createdAt', direction: 'desc' },
    pageSize: 10,
    clientsItems: [],
    total: 0,
    search: {
      term: '',
      field: 'name',
      results: [],
      isActive: false
    }
  }),

  /** 
   * Payments collection state
   * @type {import('vue').Ref<{
   *   items: Array<Object>,
   *   lastVisible: import('firebase/firestore').DocumentSnapshot|null,
   *   hasMore: boolean,
   *   filters: Object,
   *   orderBy: {field: string, direction: 'asc'|'desc'},
   *   pageSize: number,
   *   total: number,
   *   search: {
   *     term: string,
   *     field: string,
   *     results: Array<Object>,
   *     isActive: boolean
   *   }
   * }>}
   */
  payments: ref({
    items: [],
    lastVisible: null,
    hasMore: true,
    filters: {},
    orderBy: { field: 'createdAt', direction: 'desc' },
    pageSize: 10,
    clientsItems: [],
    total: 0,
    search: {
      term: '',
      field: 'name',
      results: [],
      isActive: false
    }
  }),
  /** 
   * Currently authenticated user
   * @type {import('vue').Ref<{
   *   uid: string,
   *   email: string,
   *   roles?: string[]
   * }|null>}
   */
  currentUser: ref(null),
  /** 
   * Recent user activity logs
   * @type {import('vue').Ref<Array<{
   *   type: string,
   *   description: string,
   *   timestamp: Date
   * }>>}
   */
  recentActivity: ref([]),
  /** Global loading state */
  loading: ref(false),
  
  /** Error message */
  error: ref(null),
/** auth initialization*/
  authInitialized: ref(false),
};
}
