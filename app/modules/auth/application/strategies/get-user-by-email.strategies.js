const jwt = require('jsonwebtoken');
const UserFactory = require('../factories/auth.factory');
const User = require('../../../common/entities/auth.entity');
const { validateSignInUser } = require('../../schemas/auth.schema');

class GetUserByEmailStrategies {
  constructor(authRepository, organizationRepository, employeeRepository) {
    this.authRepository = authRepository;
    this.organizationRepository = organizationRepository;
    this.employeeRepository = employeeRepository;
  }

  async execute(userData) {
    // Request validation
    const validatedData = validateSignInUser(userData); // Will throw an error if validation fails

    // Find user by email from user table
    const user = await this.authRepository.findByEmail(userData.email);
    // Check User exist or not
    if (user) {
      if (!user.is_active) {
        throw new Error("Your account is deactivated. Please contact the admin!")
      }
      const auth = new User(validatedData);
      // compare password
      const comparepassword = await auth.comparePassword(user.password);

      // check compare password is True or False
      if (comparepassword) {
        let organization = '';
        let organizationName

        let payload = {
          user_id: user.user_id,
          email: user.email,
          user_type: user.user_type,
          
        };


        // find user organization
        if (user?.user_type === 'single') {
          organization = await this.organizationRepository.findOrganizationByUserId(user.user_id);
          organizationName = await this.organizationRepository.findById(organization?.org_id);
          if (organizationName?.org_name != ''){
            if ((organizationName?.status == 'pending' || organizationName?.status == 'rejected')) {
              throw new Error(`Your account status is ${organizationName?.status}. Please contact the admin!`)
            }
          }
          payload = {
            ...payload,
            org_id: organization?.org_id,
            organization_name:organizationName?.org_name
          }
        }

        if (user?.user_type === 'employee') {
          
          const employee = await this.employeeRepository.getByUserId(user.user_id);
          organization = employee?.org_id
          organizationName = await this.organizationRepository.findById(employee?.org_id)

          payload = {
            ...payload,
            org_id: organization,
            organization_name:organizationName?.org_name,
            employee_id: employee?.employee_id,
            employee_first_name: employee?.first_name,
            employee_last_name: employee?.last_name,
            employee_type: employee?.employment_type
          }
        }
        
        // Create access token
        

        const accessToken = jwt.sign(payload, process.env.JWT_TOKEN_SECRET, {
          algorithm: 'HS256',
          expiresIn: process.env.JWT_TOKEN_EXPIRE,
        });
        // formating response
        return UserFactory.signinToObject(user, accessToken);
      }
      throw new Error('Invalid username and password');
    } else {
      throw new Error('Invalid username and password');
    }
  }
}

module.exports = GetUserByEmailStrategies;
