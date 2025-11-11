/**
 * Handle deep linking URLs
 * @param {string} url - Deep link URL
 * @param {Object} navigation - Navigation object
 */
export const handleDeepLink = (url, navigation) => {
  if (!url || !navigation) {
    return;
  }

  try {
    // Parse the URL
    const parsedUrl = new URL(url);
    const path = parsedUrl.pathname;
    const params = {};
    
    // Parse query parameters
    for (const [key, value] of parsedUrl.searchParams) {
      params[key] = value;
    }

    // Handle different deep link paths
    switch (path) {
      case '/transfer':
        navigation.navigate('Transfer', params);
        break;
        
      case '/pay-bill':
        navigation.navigate('Bills', params);
        break;
        
      case '/view-account':
        navigation.navigate('Dashboard', params);
        break;
        
      case '/transactions':
        navigation.navigate('Transactions', params);
        break;
        
      default:
        console.log('Unhandled deep link path:', path);
        break;
    }
  } catch (error) {
    console.error('Error handling deep link:', error);
  }
};

/**
 * Generate deep link for a specific screen
 * @param {string} screen - Screen name
 * @param {Object} params - Navigation parameters
 * @returns {string} Deep link URL
 */
export const generateDeepLink = (screen, params = {}) => {
  const baseUrl = 'platinum-mfb://';
  let path = '';
  const searchParams = new URLSearchParams(params);
  
  switch (screen) {
    case 'Transfer':
      path = 'transfer';
      break;
      
    case 'Bills':
      path = 'pay-bill';
      break;
      
    case 'Dashboard':
      path = 'view-account';
      break;
      
    case 'Transactions':
      path = 'transactions';
      break;
      
    default:
      path = screen.toLowerCase();
      break;
  }
  
  const queryString = searchParams.toString();
  return `${baseUrl}${path}${queryString ? `?${queryString}` : ''}`;
};

/**
 * Validate deep link URL
 * @param {string} url - URL to validate
 * @returns {boolean} Whether URL is a valid deep link
 */
export const isValidDeepLink = (url) => {
  if (!url) return false;
  
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'platinum-mfb:';
  } catch (error) {
    return false;
  }
};