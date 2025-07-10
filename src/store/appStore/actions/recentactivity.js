import { useFirestoreCollectionActions } from '../useFirestoreCollectionActions.js';

/**
 * Generates a set of Firestore actions scoped to the `recentactivity` collection.
 *
 * @param {Object} state - Pinia store state
 * @returns {Object} recentactivityActions - A set of methods to interact with the recentactivity Firestore collection
 */
export  function useRecentactivityActions(state) {
  let actionsInstance = null;

  /**
   * Lazily initializes and retrieves the recentactivity collection actions.
   * @returns {Object} Firestore collection methods for 'recentactivity'
   */
  const getActions = () => {
    if (!actionsInstance) {
      actionsInstance = useFirestoreCollectionActions('recentActivity', state);
    }
    return actionsInstance;
  };

  return {
    /**
     * Fetches the first page of Recentactivity with optional filters and sorting.
     * @function
     * @param {...any} args - Arguments forwarded to fetchInitialPage
     * @returns {Promise<void>}
     */
    fetchInitialPageRecentactivity(...args) {
      return getActions().fetchInitialPage(...args);
    },

    /**
     * Fetches the next page of Recentactivity (pagination).
     * @function
     * @param {...any} args - Arguments forwarded to fetchNextPage
     * @returns {Promise<void>}
     */
    fetchNextPageRecentactivity(...args) {
      return getActions().fetchNextPage(...args);
    },

    /**
     * Applies filters to the Recentactivity collection query.
     * @function
     * @param {...any} args - Arguments forwarded to applyFilters
     * @returns {Promise<void>}
     */
    applyRecentactivityFilters(...args) {
      return getActions().applyFilters(...args);
    },

    /**
     * Changes the sorting of the Recentactivity collection.
     * @function
     * @param {...any} args - Arguments forwarded to changeSorting
     * @returns {Promise<void>}
     */
    changeRecentactivitySorting(...args) {
      return getActions().changeSorting(...args);
    },

    /**
     * Adds a new Recentactivity document to the collection.
     * @function
     * @param {...any} args - Arguments forwarded to add
     * @returns {Promise<void>}
     */
    addRecentactivity(...args) {
      return getActions().add(...args);
    },

    /**
     * Gets a document from the collection.
     * @function
     * @param {...any} args - Arguments forwarded to get
     * @returns {Promise<void>}
     */
    getRecentactivity(...args) {
      return getActions().get(...args);
    },

    /**
     * Updates an existing Recentactivity document.
     * @function
     * @param {...any} args - Arguments forwarded to update
     * @returns {Promise<void>}
     */
    updateRecentactivity(...args) {
      return getActions().update(...args);
    },

    /**
     * Searches Recentactivity documents by a term and optional field.
     * @function
     * @param {...any} args - Arguments forwarded to search
     * @returns {Promise<void>}
     */
    searchRecentactivity(...args) {
      return getActions().search(...args);
    },

    /**
     * Clears the current Recentactivity search results.
     * @function
     * @param {...any} args - Arguments forwarded to clearSearch
     * @returns {Promise<void>}
     */
    clearRecentactivitySearch(...args) {
      return getActions().clearSearch(...args);
    },

    /**
     * Deletes a Recentactivity document by ID.
     * @function
     * @param {...any} args - Arguments forwarded to remove
     * @returns {Promise<void>}
     */
    deleteRecentactivity(...args) {
      return getActions().remove(...args);
    },

    /**
     * Assigns roles to a recentactivity user.
     * @function
     * @param {...any} args - Arguments forwarded to assignRoles
     * @returns {Promise<void>}
     */
    assignRecentactivityRoles(...args) {
      return getActions().assignRoles(...args);
    },

    /**
     * Revokes roles from a recentactivity user.
     * @function
     * @param {...any} args - Arguments forwarded to revokeRoles
     * @returns {Promise<void>}
     */
    revokeRecentactivityRoles(...args) {
      return getActions().revokeRoles(...args);
    },

  };
}
