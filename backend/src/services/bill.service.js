// This is a simplified service for demonstration purposes
// In a real application, you would interact with a database

class BillService {
  constructor() {
    // In a real app, this would be a database connection
    this.billPayments = new Map();
    this.categories = [
      { id: 'airtime', name: 'Airtime & Data' },
      { id: 'electricity', name: 'Electricity Bills' },
      { id: 'cable', name: 'Cable TV & Internet' },
      { id: 'water', name: 'Water Bills' },
      { id: 'education', name: 'Education' },
      { id: 'insurance', name: 'Insurance' },
      { id: 'government', name: 'Government Services' },
    ];
    
    this.billers = {
      airtime: [
        { id: 'mtn', name: 'MTN Nigeria', category: 'airtime' },
        { id: 'glo', name: 'Glo Nigeria', category: 'airtime' },
        { id: 'airtel', name: 'Airtel Nigeria', category: 'airtime' },
        { id: '9mobile', name: '9mobile Nigeria', category: 'airtime' },
      ],
      electricity: [
        { id: 'ibedc', name: 'Ibadan Electricity Distribution Company', category: 'electricity' },
        { id: 'ekedc', name: 'Enugu Electricity Distribution Company', category: 'electricity' },
        { id: 'aedc', name: 'Abuja Electricity Distribution Company', category: 'electricity' },
        { id: 'kedco', name: 'Kano Electricity Distribution Company', category: 'electricity' },
      ],
      cable: [
        { id: 'dstv', name: 'DSTV', category: 'cable' },
        { id: 'gotv', name: 'GOtv', category: 'cable' },
        { id: 'startimes', name: 'Startimes', category: 'cable' },
        { id: 'spectranet', name: 'Spectranet', category: 'cable' },
      ],
      water: [
        { id: 'lwsc', name: 'Lagos Water Corporation', category: 'water' },
        { id: 'ewc', name: 'Enugu Water Corporation', category: 'water' },
      ],
      education: [
        { id: 'unilag', name: 'University of Lagos', category: 'education' },
        { id: 'ui', name: 'University of Ibadan', category: 'education' },
      ],
      insurance: [
        { id: 'aiico', name: 'AIICO Insurance', category: 'insurance' },
        { id: 'cornerstone', name: 'Cornerstone Insurance', category: 'insurance' },
      ],
      government: [
        { id: 'frsc', name: 'Federal Road Safety Corps', category: 'government' },
        { id: 'lasuth', name: 'Lagos State University Teaching Hospital', category: 'government' },
      ],
    };
  }

  /**
   * Get bill payment categories
   * @returns {Promise<Array>} Array of categories
   */
  async getCategories() {
    try {
      console.log('Retrieved bill categories');
      return this.categories;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }

  /**
   * Get billers by category
   * @param {string} category - Bill category
   * @returns {Promise<Array>} Array of billers
   */
  async getBillersByCategory(category) {
    try {
      const billers = this.billers[category] || [];
      console.log(`Retrieved ${billers.length} billers for category ${category}`);
      return billers;
    } catch (error) {
      console.error('Error fetching billers:', error);
      throw error;
    }
  }

  /**
   * Create a new bill payment record
   * @param {Object} billPaymentData - Bill payment data
   * @returns {Promise<Object>} Created bill payment
   */
  async createBillPayment(billPaymentData) {
    try {
      // In a real app, this would insert into the database
      const billPayment = {
        ...billPaymentData,
        createdAt: new Date(),
        completedAt: new Date(),
      };
      
      if (!this.billPayments.has(billPayment.userId)) {
        this.billPayments.set(billPayment.userId, []);
      }
      
      this.billPayments.get(billPayment.userId).push(billPayment);
      console.log('Created bill payment:', billPayment);
      return billPayment;
    } catch (error) {
      console.error('Error creating bill payment:', error);
      throw error;
    }
  }

  /**
   * Get bill payment history for a user
   * @param {string} userId - User ID
   * @param {number} page - Page number (default: 1)
   * @param {number} limit - Number of payments per page (default: 10)
   * @returns {Promise<Object>} Paginated bill payments
   */
  async getBillPaymentHistory(userId, page = 1, limit = 10) {
    try {
      // In a real app, this would query the database with pagination
      const userPayments = this.billPayments.get(userId) || [];
      const total = userPayments.length;
      const offset = (page - 1) * limit;
      const paginatedPayments = userPayments.slice(offset, offset + limit);
      
      console.log(`Retrieved ${paginatedPayments.length} bill payments for user ${userId} (page ${page})`);
      
      return {
        payments: paginatedPayments,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      console.error('Error fetching bill payment history:', error);
      throw error;
    }
  }

  /**
   * Get a specific bill payment by ID
   * @param {string} paymentId - Payment ID
   * @param {string} userId - User ID
   * @returns {Promise<Object|null>} Bill payment or null if not found
   */
  async getBillPaymentById(paymentId, userId) {
    try {
      // In a real app, this would query the database
      const userPayments = this.billPayments.get(userId) || [];
      const payment = userPayments.find(p => p.id === paymentId);
      
      if (payment) {
        console.log(`Found bill payment ${paymentId} for user ${userId}`);
      } else {
        console.log(`Bill payment ${paymentId} not found for user ${userId}`);
      }
      
      return payment || null;
    } catch (error) {
      console.error('Error fetching bill payment by ID:', error);
      throw error;
    }
  }
}

// Export singleton instance
module.exports = new BillService();