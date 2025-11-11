import { CommonActions } from '@react-navigation/native';

// Navigation reference
let navigationRef = null;

/**
 * Set the navigation reference
 * @param {Object} ref - Navigation reference
 */
export const setNavigationRef = (ref) => {
  navigationRef = ref;
};

/**
 * Navigate to a screen
 * @param {string} screen - Screen name
 * @param {Object} params - Navigation parameters
 */
export const navigate = (screen, params = {}) => {
  if (navigationRef) {
    navigationRef.navigate(screen, params);
  }
};

/**
 * Go back to the previous screen
 */
export const goBack = () => {
  if (navigationRef) {
    navigationRef.goBack();
  }
};

/**
 * Reset the navigation stack
 * @param {Array} routes - Routes to reset to
 */
export const reset = (routes) => {
  if (navigationRef) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes,
      })
    );
  }
};

/**
 * Replace the current screen
 * @param {string} screen - Screen name
 * @param {Object} params - Navigation parameters
 */
export const replace = (screen, params = {}) => {
  if (navigationRef) {
    navigationRef.dispatch(
      CommonActions.replace(screen, params)
    );
  }
};

/**
 * Push a new screen onto the stack
 * @param {string} screen - Screen name
 * @param {Object} params - Navigation parameters
 */
export const push = (screen, params = {}) => {
  if (navigationRef) {
    navigationRef.dispatch(
      CommonActions.push(screen, params)
    );
  }
};

/**
 * Pop the current screen from the stack
 */
export const pop = () => {
  if (navigationRef) {
    navigationRef.dispatch(
      CommonActions.pop()
    );
  }
};

/**
 * Pop to the top of the stack
 */
export const popToTop = () => {
  if (navigationRef) {
    navigationRef.dispatch(
      CommonActions.popToTop()
    );
  }
};