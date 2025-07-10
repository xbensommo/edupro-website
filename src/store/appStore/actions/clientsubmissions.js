import { useFirestoreCollectionActions } from '../useFirestoreCollectionActions.js';

/**
 * Generates a set of Firestore actions scoped to the `clientsubmissions` collection.
 *
 * @param {Object} state - Pinia store state
 * @returns {Object} clientsubmissionsActions - A set of methods to interact with the clientsubmissions Firestore collection
 */
export  function useClientsubmissionsActions(state) {
  let actionsInstance = null;

  /**
   * Lazily initializes and retrieves the clientsubmissions collection actions.
   * @returns {Object} Firestore collection methods for 'clientsubmissions'
   */
  const getActions = () => {
    if (!actionsInstance) {
      actionsInstance = useFirestoreCollectionActions('clientsubmissions', state);
    }
    return actionsInstance;
  };

  return {
    /**
     * Fetches the first page of Clientsubmissions with optional filters and sorting.
     * @function
     * @param {...any} args - Arguments forwarded to fetchInitialPage
     * @returns {Promise<void>}
     */
    fetchInitialPageClientsubmissions(...args) {
      return  getActions().fetchInitialPage(...args);
    },

    /**
     * Fetches the next page of Clientsubmissions (pagination).
     * @function
     * @param {...any} args - Arguments forwarded to fetchNextPage
     * @returns {Promise<void>}
     */
    fetchNextPageClientsubmissions(...args) {
      return getActions().fetchNextPage(...args);
    },

    /**
     * Applies filters to the Clientsubmissions collection query.
     * @function
     * @param {...any} args - Arguments forwarded to applyFilters
     * @returns {Promise<void>}
     */
    applyClientsubmissionsFilters(...args) {
      return getActions().applyFilters(...args);
    },

    /**
     * Changes the sorting of the Clientsubmissions collection.
     * @function
     * @param {...any} args - Arguments forwarded to changeSorting
     * @returns {Promise<void>}
     */
    changeClientsubmissionsSorting(...args) {
      return getActions().changeSorting(...args);
    },

    /**
     * Adds a new Clientsubmissions document to the collection.
     * @function
     * @param {...any} args - Arguments forwarded to add
     * @returns {Promise<void>}
     */
    addClientsubmissions(...args) {
      return getActions().add(...args);
    },

    /**
     * Gets a document from the collection.
     * @function
     * @param {...any} args - Arguments forwarded to get
     * @returns {Promise<void>}
     */
    getClientsubmissions(...args) {
      return getActions().get(...args);
    },
    /**
     * Gets a document from the collection.
     * @function
     * @param {...any} args - Arguments forwarded to get
     * @returns {Promise<void>}
     */
    getClientsubmissionsById(id) {
      
      return  getActions().getWhere('clientId', '==', id);
      
    },

    /**
     * Updates an existing Clientsubmissions document.
     * @function
     * @param {...any} args - Arguments forwarded to update
     * @returns {Promise<void>}
     */
    updateClientsubmissions(...args) {
      return getActions().update(...args);
    },

    /**
     * Searches Clientsubmissions documents by a term and optional field.
     * @function
     * @param {...any} args - Arguments forwarded to search
     * @returns {Promise<void>}
     */
    searchClientsubmissions(...args) {
      return getActions().search(...args);
    },

    /**
     * Clears the current Clientsubmissions search results.
     * @function
     * @param {...any} args - Arguments forwarded to clearSearch
     * @returns {Promise<void>}
     */
    clearClientsubmissionsSearch(...args) {
      return getActions().clearSearch(...args);
    },

    /**
     * Deletes a Clientsubmissions document by ID.
     * @function
     * @param {...any} args - Arguments forwarded to remove
     * @returns {Promise<void>}
     */
    deleteClientsubmissions(...args) {
      return getActions().remove(...args);
    },

    /**
     * Assigns roles to a clientsubmissions user.
     * @function
     * @param {...any} args - Arguments forwarded to assignRoles
     * @returns {Promise<void>}
     */
    assignClientsubmissionsRoles(...args) {
      return getActions().assignRoles(...args);
    },

    /**
     * Revokes roles from a clientsubmissions user.
     * @function
     * @param {...any} args - Arguments forwarded to revokeRoles
     * @returns {Promise<void>}
     */
    revokeClientsubmissionsRoles(...args) {
      return getActions().revokeRoles(...args);
    },

  };
}
