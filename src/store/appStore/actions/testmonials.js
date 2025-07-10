import { useFirestoreCollectionActions } from '../useFirestoreCollectionActions.js';

/**
 * Generates a set of Firestore actions scoped to the `Testmonials` collection.
 *
 * @param {Object} state - Pinia store state
 * @returns {Object} TestmonialsActions - A set of methods to interact with the Testmonials Firestore collection
 */
export  function useTestmonialsActions(state) {
  let actionsInstance = null;

  /**
   * Lazily initializes and retrieves the Testmonials collection actions.
   * @returns {Object} Firestore collection methods for 'Testmonials'
   */
  const getActions = () => {
    if (!actionsInstance) {
      actionsInstance = useFirestoreCollectionActions('testmonials', state);
    }
    return actionsInstance;
  };

  return {
    /**
     * Fetches the first page of Testmonials with optional filters and sorting.
     * @function
     * @param {...any} args - Arguments forwarded to fetchInitialPage
     * @returns {Promise<void>}
     */
    fetchInitialPageTestmonials(...args) {
      return getActions().fetchInitialPage(...args);
    },

    /**
     * Fetches the next page of Testmonials (pagination).
     * @function
     * @param {...any} args - Arguments forwarded to fetchNextPage
     * @returns {Promise<void>}
     */
    fetchNextPageTestmonials(...args) {
      return getActions().fetchNextPage(...args);
    },

    /**
     * Applies filters to the Testmonials collection query.
     * @function
     * @param {...any} args - Arguments forwarded to applyFilters
     * @returns {Promise<void>}
     */
    applyTestmonialsFilters(...args) {
      return getActions().applyFilters(...args);
    },

    /**
     * Changes the sorting of the Testmonials collection.
     * @function
     * @param {...any} args - Arguments forwarded to changeSorting
     * @returns {Promise<void>}
     */
    changeTestmonialsSorting(...args) {
      return getActions().changeSorting(...args);
    },

    /**
     * Adds a new Testmonials document to the collection.
     * @function
     * @param {...any} args - Arguments forwarded to add
     * @returns {Promise<void>}
     */
    addTestmonials(...args) {
      return getActions().add(...args);
    },

    /**
     * Gets a document from the collection.
     * @function
     * @param {...any} args - Arguments forwarded to get
     * @returns {Promise<void>}
     */
    getTestmonials(...args) {
      return getActions().get(...args);
    },

       /**
     * Gets a document from the collection.
     * @function
     * @param {...any} args - Arguments forwarded to get
     * @returns {Promise<void>}
     */
    getApprovedTestmonials() {
      
      return  getActions().getWhere('status', '==', 'approved');
      
    },

    /**
     * Updates an existing Testmonials document.
     * @function
     * @param {...any} args - Arguments forwarded to update
     * @returns {Promise<void>}
     */
    updateTestmonials(...args) {
      return getActions().update(...args);
    },

    /**
     * Searches Testmonials documents by a term and optional field.
     * @function
     * @param {...any} args - Arguments forwarded to search
     * @returns {Promise<void>}
     */
    searchTestmonials(...args) {
      return getActions().search(...args);
    },

    /**
     * Clears the current Testmonials search results.
     * @function
     * @param {...any} args - Arguments forwarded to clearSearch
     * @returns {Promise<void>}
     */
    clearTestmonialsSearch(...args) {
      return getActions().clearSearch(...args);
    },

    /**
     * Deletes a Testmonials document by ID.
     * @function
     * @param {...any} args - Arguments forwarded to remove
     * @returns {Promise<void>}
     */
    deleteTestmonials(...args) {
      return getActions().remove(...args);
    },

    /**
     * Assigns roles to a Testmonials user.
     * @function
     * @param {...any} args - Arguments forwarded to assignRoles
     * @returns {Promise<void>}
     */
    assignTestmonialsRoles(...args) {
      return getActions().assignRoles(...args);
    },

    /**
     * Revokes roles from a Testmonials user.
     * @function
     * @param {...any} args - Arguments forwarded to revokeRoles
     * @returns {Promise<void>}
     */
    revokeTestmonialsRoles(...args) {
      return getActions().revokeRoles(...args);
    },

  };
}
