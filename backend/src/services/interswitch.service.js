const { v4: uuidv4 } = require('uuid');

/**
 * Mock Interswitch service
 * In a real implementation, this would integrate with the actual Interswitch API
 */
class InterswitchService {
  /**
   * Validate customer details for bill payment
   * @param {string} billerId - Biller ID
   * @param {string} customerId - Customer ID
   * @returns {Promise<Object>} Validation response
   */
  async validateCustomer(billerId, customerId) {
    try {
      // In a real implementation, this would call the Interswitch API
      console.log('Validating customer with Interswitch:', { billerId, customerId });
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Generate mock response (in a real app, this would check against actual data)
      const isValid = customerId.length >= 6 && customerId.length <= 20;
      
      const response = {
        success: isValid,
        billerId,
        billerName: this.getBillerName(billerId),
        billCategory: this.getBillerCategory(billerId),
        customerId,
        customerName: isValid ? this.generateMockCustomerName() : null,
        message: isValid ? 'Customer validated successfully' : 'Invalid customer ID',
      };
      
      console.log('Interswitch customer validation response:', response);
      return response;
    } catch (error) {
      console.error('Interswitch customer validation error:', error);
      return {
        success: false,
        message: 'Failed to validate customer with Interswitch',
      };
    }
  }

  /**
   * Process a bill payment through Interswitch
   * @param {Object} paymentData - Payment data
   * @returns {Promise<Object>} Payment response
   */
  async processPayment(paymentData) {
    try {
      // In a real implementation, this would call the Interswitch API
      console.log('Processing bill payment with Interswitch:', paymentData);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate mock response
      const response = {
        success: true,
        transactionId: `INT-${uuidv4().substring(0, 8)}`,
        reference: paymentData.reference,
        status: 'completed',
        message: 'Bill payment processed successfully with Interswitch',
      };
      
      console.log('Interswitch payment response:', response);
      return response;
    } catch (error) {
      console.error('Interswitch payment error:', error);
      return {
        success: false,
        message: 'Failed to process bill payment with Interswitch',
      };
    }
  }

  /**
   * Get biller name by ID
   * @param {string} billerId - Biller ID
   * @returns {string} Biller name
   */
  getBillerName(billerId) {
    const billers = {
      'mtn': 'MTN Nigeria',
      'glo': 'Glo Nigeria',
      'airtel': 'Airtel Nigeria',
      '9mobile': '9mobile Nigeria',
      'ibedc': 'Ibadan Electricity Distribution Company',
      'ekedc': 'Enugu Electricity Distribution Company',
      'aedc': 'Abuja Electricity Distribution Company',
      'dstv': 'DSTV',
      'gotv': 'GOtv',
      'startimes': 'Startimes',
    };
    
    return billers[billerId] || 'Unknown Biller';
  }

  /**
   * Get biller category by ID
   * @param {string} billerId - Biller ID
   * @returns {string} Biller category
   */
  getBillerCategory(billerId) {
    const categories = {
      'mtn': 'airtime',
      'glo': 'airtime',
      'airtel': 'airtime',
      '9mobile': 'airtime',
      'ibedc': 'electricity',
      'ekedc': 'electricity',
      'aedc': 'electricity',
      'dstv': 'cable',
      'gotv': 'cable',
      'startimes': 'cable',
    };
    
    return categories[billerId] || 'other';
  }

  /**
   * Generate a mock customer name
   * @returns {string} Generated customer name
   */
  generateMockCustomerName() {
    const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'James', 'Lisa', 'Robert', 'Mary'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
    
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    return `${firstName} ${lastName}`;
  }
}

// Export singleton instance
module.exports = new InterswitchService();