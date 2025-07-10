import { useFirestoreCollectionActions } from '../useFirestoreCollectionActions.js';

/**
 * Generates a set of Firestore actions scoped to the `payments` collection.
 *
 * @param {Object} state - Pinia store state
 * @returns {Object} paymentsActions - A set of methods to interact with the payments Firestore collection
 */
export  function usePaymentsActions(state) {
  let actionsInstance = null;

  /**
   * Lazily initializes and retrieves the payments collection actions.
   * @returns {Object} Firestore collection methods for 'payments'
   */
  const getActions = () => {
    if (!actionsInstance) {
      actionsInstance = useFirestoreCollectionActions('payments', state);
    }
    return actionsInstance;
  };

  return {
    /**
     * Fetches the first page of Payments with optional filters and sorting.
     * @function
     * @param {...any} args - Arguments forwarded to fetchInitialPage
     * @returns {Promise<void>}
     */
    fetchInitialPagePayments(...args) {
      return getActions().fetchInitialPage(...args);
    },

    /**
     * Fetches the next page of Payments (pagination).
     * @function
     * @param {...any} args - Arguments forwarded to fetchNextPage
     * @returns {Promise<void>}
     */
    fetchNextPagePayments(...args) {
      return getActions().fetchNextPage(...args);
    },

    /**
     * Applies filters to the Payments collection query.
     * @function
     * @param {...any} args - Arguments forwarded to applyFilters
     * @returns {Promise<void>}
     */
    applyPaymentsFilters(...args) {
      return getActions().applyFilters(...args);
    },

    /**
     * Changes the sorting of the Payments collection.
     * @function
     * @param {...any} args - Arguments forwarded to changeSorting
     * @returns {Promise<void>}
     */
    changePaymentsSorting(...args) {
      return getActions().changeSorting(...args);
    },

    /**
     * Adds a new Payments document to the collection.
     * @function
     * @param {...any} args - Arguments forwarded to add
     * @returns {Promise<void>}
     */
    addPayments(...args) {
      return getActions().add(...args);
    },

    /**
     * Gets a document from the collection.
     * @function
     * @param {...any} args - Arguments forwarded to get
     * @returns {Promise<void>}
     */
    getPayments(...args) {
      return getActions().get(...args);
    },

    /**
     * Updates an existing Payments document.
     * @function
     * @param {...any} args - Arguments forwarded to update
     * @returns {Promise<void>}
     */
    updatePayments(...args) {
      return getActions().update(...args);
    },

    /**
     * Searches Payments documents by a term and optional field.
     * @function
     * @param {...any} args - Arguments forwarded to search
     * @returns {Promise<void>}
     */
    searchPayments(...args) {
      return getActions().search(...args);
    },

    /**
     * Clears the current Payments search results.
     * @function
     * @param {...any} args - Arguments forwarded to clearSearch
     * @returns {Promise<void>}
     */
    clearPaymentsSearch(...args) {
      return getActions().clearSearch(...args);
    },

    /**
     * Deletes a Payments document by ID.
     * @function
     * @param {...any} args - Arguments forwarded to remove
     * @returns {Promise<void>}
     */
    deletePayments(...args) {
      return getActions().remove(...args);
    },

    /**
     * Assigns roles to a payments user.
     * @function
     * @param {...any} args - Arguments forwarded to assignRoles
     * @returns {Promise<void>}
     */
    assignPaymentsRoles(...args) {
      return getActions().assignRoles(...args);
    },

    /**
     * Revokes roles from a payments user.
     * @function
     * @param {...any} args - Arguments forwarded to revokeRoles
     * @returns {Promise<void>}
     */
    revokePaymentsRoles(...args) {
      return getActions().revokeRoles(...args);
    },

  };
}
