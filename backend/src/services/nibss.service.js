const { v4: uuidv4 } = require('uuid');

/**
 * Mock NIBSS (Nigeria Inter-Bank Settlement System) service
 * In a real implementation, this would integrate with the actual NIBSS NIP API
 */
class NIBSSService {
  /**
   * Validate an account number through NIBSS NIP
   * @param {string} accountNumber - Account number to validate
   * @param {string} bankCode - Bank code
   * @returns {Promise<Object>} Validation response
   */
  async validateAccount(accountNumber, bankCode) {
    try {
      // In a real implementation, this would call the NIBSS NIP API
      console.log('Validating account through NIBSS NIP:', { accountNumber, bankCode });
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Generate mock response (in a real app, this would check against actual data)
      const isValid = accountNumber.length === 10 && /^\d+$/.test(accountNumber);
      
      const response = {
        success: isValid,
        accountNumber,
        accountName: isValid ? this.generateMockAccountName() : null,
        bankCode,
        message: isValid ? 'Account validated successfully through NIBSS' : 'Invalid account number',
      };
      
      console.log('NIBSS account validation response:', response);
      return response;
    } catch (error) {
      console.error('NIBSS account validation error:', error);
      return {
        success: false,
        message: 'Failed to validate account through NIBSS',
      };
    }
  }

  /**
   * Process an inter-bank transfer through NIBSS NIP
   * @param {Object} transferData - Transfer data
   * @returns {Promise<Object>} Transfer response
   */
  async processTransfer(transferData) {
    try {
      // In a real implementation, this would call the NIBSS NIP API
      console.log('Processing inter-bank transfer through NIBSS NIP:', transferData);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate mock response
      const response = {
        success: true,
        transactionId: `NIP-${uuidv4().substring(0, 8)}`,
        reference: transferData.reference,
        status: 'completed',
        message: 'Transfer processed successfully through NIBSS NIP',
      };
      
      console.log('NIBSS transfer response:', response);
      return response;
    } catch (error) {
      console.error('NIBSS transfer error:', error);
      return {
        success: false,
        message: 'Failed to process transfer through NIBSS NIP',
      };
    }
  }

  /**
   * Get list of banks from NIBSS
   * @returns {Promise<Object>} Bank list response
   */
  async getBankList() {
    try {
      // In a real implementation, this would call the NIBSS API
      console.log('Fetching bank list from NIBSS');
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Mock bank list
      const banks = [
        { code: '011', name: 'First Bank of Nigeria' },
        { code: '014', name: 'MainStreet Bank' },
        { code: '023', name: 'CitiBank Nigeria' },
        { code: '032', name: 'Union Bank of Nigeria' },
        { code: '033', name: 'United Bank for Africa' },
        { code: '035', name: 'Wema Bank' },
        { code: '044', name: 'Access Bank' },
        { code: '050', name: 'Ecobank Nigeria' },
        { code: '057', name: 'Zenith Bank' },
        { code: '058', name: 'Guaranty Trust Bank' },
        { code: '063', name: 'Diamond Bank' },
        { code: '070', name: 'Fidelity Bank' },
        { code: '076', name: 'Polaris Bank' },
        { code: '082', name: 'Keystone Bank' },
        { code: '084', name: 'Enterprise Bank' },
        { code: '085', name: 'Bank of Africa' },
        { code: '091', name: 'Covenant Microfinance Bank' },
        { code: '092', name: 'Sterling Bank' },
        { code: '093', name: 'Providus Bank' },
        { code: '094', name: 'Parallex Bank' },
        { code: '095', name: 'Platinum Mortgage Bank' },
        { code: '096', name: 'Platinum Microfinance Bank' }, // Our bank
        { code: '097', name: 'First Trust Mortgage Bank' },
        { code: '098', name: 'Mutual Trust Microfinance Bank' },
        { code: '099', name: 'Nigerian Police Force Microfinance Bank' },
        { code: '100', name: 'Suntrust Bank' },
        { code: '101', name: 'New Prudential Bank' },
        { code: '102', name: 'Titan Trust Bank' },
        { code: '103', name: 'Globus Bank' },
        { code: '104', name: 'Parallex Microfinance Bank' },
        { code: '105', name: 'VFD Microfinance Bank' },
        { code: '106', name: 'TCF MFB' },
        { code: '107', name: 'Rubies MFB' },
        { code: '108', name: 'Paga MFB' },
        { code: '109', name: 'Sparkle Bank' },
        { code: '110', name: 'Kuda Bank' },
        { code: '111', name: 'PalmPay' },
        { code: '112', name: 'Opay' },
        { code: '113', name: 'Carbon Bank' },
        { code: '114', name: 'VBank' },
        { code: '115', name: 'Rand Merchant Bank' },
        { code: '116', name: 'Prestige Bank' },
        { code: '117', name: 'Kredi Bank' },
        { code: '118', name: 'Ikoyi Osun MFB' },
        { code: '119', name: 'NPF Microfinance Bank' },
        { code: '120', name: 'Petra Mircofinance Bank' },
        { code: '121', name: 'Accion Microfinance Bank' },
        { code: '122', name: 'Fina Trust Microfinance Bank' },
        { code: '123', name: 'Firmus MFB' },
        { code: '124', name: 'Cellulant' },
        { code: '125', name: 'ASO Savings and Loans' },
        { code: '126', name: 'Mint Finex' },
        { code: '127', name: 'Arise Bank' },
        { code: '128', name: 'Gowans Bank' },
        { code: '129', name: 'Gateway Mortgage Bank' },
        { code: '130', name: 'Astrapolaris MFB' },
        { code: '131', name: 'Bainescredit MFB' },
        { code: '132', name: 'Esan MFB' },
        { code: '133', name: 'Mkobo MFB' },
        { code: '134', name: 'Coronation Merchant Bank' },
        { code: '135', name: 'Foresight Bank' },
        { code: '136', name: 'Patrickgold MFB' },
        { code: '137', name: 'Infinity MFB' },
        { code: '138', name: 'Fedpoly Nasarawa MFB' },
        { code: '139', name: 'Addosser MFB' },
        { code: '140', name: 'Ammoney MFB' },
        { code: '141', name: 'Eartholeum (Qik Qik)' },
        { code: '142', name: 'Rephidim MFB' },
        { code: '143', name: 'Ilisan MFB' },
        { code: '144', name: 'GoMoney' },
        { code: '145', name: 'Lotus Bank' },
        { code: '146', name: 'FBNQuest Merchant Bank' },
        { code: '147', name: 'Mutual Benefits Microfinance Bank' },
        { code: '148', name: 'BestStone MFB' },
        { code: '149', name: 'First Generation Mortgage Bank' },
        { code: '150', name: 'Bosak Bank' },
        { code: '151', name: 'Lagos Building Investment Company' },
        { code: '152', name: 'NIRSAL MFB' },
        { code: '153', name: 'Corestep MFB' },
        { code: '154', name: 'Empire Trust Bank' },
        { code: '155', name: 'Finca MFB' },
        { code: '156', name: 'FSDH Merchant Bank' },
        { code: '157', name: 'Gateway Mortgage Bank' },
        { code: '158', name: 'Gokada' },
        { code: '159', name: 'Heritage Bank' },
        { code: '160', name: 'Ibile MFB' },
        { code: '161', name: 'Infinity Bank' },
        { code: '162', name: 'Jaiz Bank' },
        { code: '163', name: 'Kebbi State MFB' },
        { code: '164', name: 'Kontagora MFB' },
        { code: '165', name: 'Kwara State MFB' },
        { code: '166', name: 'Links MFB' },
        { code: '167', name: 'Mayfair MFB' },
        { code: '168', name: 'Mimoney MFB' },
        { code: '169', name: 'Molusi Bank' },
        { code: '170', name: 'Navy MFB' },
        { code: '171', name: 'Niger State MFB' },
        { code: '172', name: 'Ohafia MFB' },
        { code: '173', name: 'Okpoga MFB' },
        { code: '174', name: 'Omoluabi MFB' },
        { code: '175', name: 'Oowaa MFB' },
        { code: '176', name: 'Ozone Bank' },
        { code: '177', name: 'Paystack/Terminal' },
        { code: '178', name: 'Pecantrust MFB' },
        { code: '179', name: 'Petra MFB' },
        { code: '180', name: 'Platinum MFB' },
        { code: '181', name: 'QuickFund MFB' },
        { code: '182', name: 'Refuge Mortgage Bank' },
        { code: '183', name: 'Reliance Bank' },
        { code: '184', name: 'Safetrust MFB' },
        { code: '185', name: 'Solid Bank' },
        { code: '186', name: 'Solid Rock MFB' },
        { code: '187', name: 'Stellas Bank' },
        { code: '188', name: 'Sunbeam Bank' },
        { code: '189', name: 'Tagpay' },
        { code: '190', name: 'Taj Bank' },
        { code: '191', name: 'Trident Bank' },
        { code: '192', name: 'Trustbanc J6 Bank' },
        { code: '193', name: 'Uhuru Bank' },
        { code: '194', name: 'Unaab Microfinance Bank' },
        { code: '195', name: 'Unical MFB' },
        { code: '196', name: 'VFD MFB' },
        { code: '197', name: 'Visa Bank' },
        { code: '198', name: 'Wetland Bank' },
        { code: '199', name: 'Xslnce Bank' },
        { code: '200', name: 'Yes Microfinance Bank' },
        { code: '201', name: 'Yuulta Bank' },
        { code: '202', name: 'Zikora MFB' },
        { code: '203', name: 'Zummie Bank' },
      ];
      
      console.log('NIBSS bank list response:', { banks });
      return {
        success: true,
        banks,
      };
    } catch (error) {
      console.error('NIBSS bank list error:', error);
      return {
        success: false,
        message: 'Failed to fetch bank list from NIBSS',
      };
    }
  }

  /**
   * Validate BVN through NIBSS
   * @param {string} bvn - BVN to validate
   * @returns {Promise<Object>} BVN validation response
   */
  async validateBVN(bvn) {
    try {
      // In a real implementation, this would call the NIBSS BVN API
      console.log('Validating BVN through NIBSS:', bvn);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Generate mock response (in a real app, this would check against actual data)
      const isValid = bvn.length === 11 && /^\d+$/.test(bvn);
      
      const response = {
        success: isValid,
        bvn,
        firstName: isValid ? 'John' : null,
        lastName: isValid ? 'Doe' : null,
        middleName: isValid ? 'Smith' : null,
        dateOfBirth: isValid ? '1990-01-01' : null,
        phoneNumber: isValid ? '+2348012345678' : null,
        registrationDate: isValid ? '2020-01-01' : null,
        message: isValid ? 'BVN validated successfully through NIBSS' : 'Invalid BVN',
      };
      
      console.log('NIBSS BVN validation response:', response);
      return response;
    } catch (error) {
      console.error('NIBSS BVN validation error:', error);
      return {
        success: false,
        message: 'Failed to validate BVN through NIBSS',
      };
    }
  }

  /**
   * Generate a mock account name
   * @returns {string} Generated account name
   */
  generateMockAccountName() {
    const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'James', 'Lisa', 'Robert', 'Mary'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
    
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    return `${firstName} ${lastName}`;
  }
}

// Export singleton instance
module.exports = new NIBSSService();