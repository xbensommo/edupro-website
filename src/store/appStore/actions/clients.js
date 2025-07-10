import { useFirestoreCollectionActions } from '../useFirestoreCollectionActions.js';

/**
 * Generates a set of Firestore actions scoped to the `clients` collection.
 *
 * @param {Object} state - Pinia store state
 * @returns {Object} clientsActions - A set of methods to interact with the clients Firestore collection
 */
export  function useClientsActions(state) {
  let actionsInstance = null;

  /**
   * Lazily initializes and retrieves the clients collection actions.
   * @returns {Object} Firestore collection methods for 'clients'
   */
  const getActions = () => {
    if (!actionsInstance) {
      actionsInstance = useFirestoreCollectionActions('clients', state);
    }
    return actionsInstance;
  };

  return {
    /**
     * Fetches the first page of Clients with optional filters and sorting.
     * @function
     * @param {...any} args - Arguments forwarded to fetchInitialPage
     * @returns {Promise<void>}
     */
    fetchInitialPageClients(...args) {
      return getActions().fetchInitialPage(...args);
    },

    /**
     * Fetches the next page of Clients (pagination).
     * @function
     * @param {...any} args - Arguments forwarded to fetchNextPage
     * @returns {Promise<void>}
     */
    fetchNextPageClients(...args) {
      return getActions().fetchNextPage(...args);
    },

    /**
     * Applies filters to the Clients collection query.
     * @function
     * @param {...any} args - Arguments forwarded to applyFilters
     * @returns {Promise<void>}
     */
    applyClientsFilters(...args) {
      return getActions().applyFilters(...args);
    },

    /**
     * Changes the sorting of the Clients collection.
     * @function
     * @param {...any} args - Arguments forwarded to changeSorting
     * @returns {Promise<void>}
     */
    changeClientsSorting(...args) {
      return getActions().changeSorting(...args);
    },

    /**
     * Adds a new Clients document to the collection.
     * @function
     * @param {...any} args - Arguments forwarded to add
     * @returns {Promise<void>}
     */
    addClients(...args) {
      return getActions().add(...args);
    },

    /**
     * Gets a document from the collection.
     * @function
     * @param {...any} args - Arguments forwarded to get
     * @returns {Promise<void>}
     */
    getClients(...args) {
      return getActions().get(...args);
    },

    /**
     * Updates an existing Clients document.
     * @function
     * @param {...any} args - Arguments forwarded to update
     * @returns {Promise<void>}
     */
    updateClients(...args) {
      return getActions().update(...args);
    },

    /**
     * Searches Clients documents by a term and optional field.
     * @function
     * @param {...any} args - Arguments forwarded to search
     * @returns {Promise<void>}
     */
    searchClients(...args) {
      return getActions().search(...args);
    },

    /**
     * Clears the current Clients search results.
     * @function
     * @param {...any} args - Arguments forwarded to clearSearch
     * @returns {Promise<void>}
     */
    clearClientsSearch(...args) {
      return getActions().clearSearch(...args);
    },

    /**
     * Deletes a Clients document by ID.
     * @function
     * @param {...any} args - Arguments forwarded to remove
     * @returns {Promise<void>}
     */
    deleteClients(...args) {
      return getActions().remove(...args);
    },

    /**
     * Assigns roles to a clients user.
     * @function
     * @param {...any} args - Arguments forwarded to assignRoles
     * @returns {Promise<void>}
     */
    assignClientsRoles(...args) {
      return getActions().assignRoles(...args);
    },

    /**
     * Revokes roles from a clients user.
     * @function
     * @param {...any} args - Arguments forwarded to revokeRoles
     * @returns {Promise<void>}
     */
    revokeClientsRoles(...args) {
      return getActions().revokeRoles(...args);
    },

  };
}
