const UserFactory = require('../factories/auth.factory');
const User = require('../../entities/auth.entity');
const { validateCreateUser } = require('../../schemas/auth.schema');

class CreateUserStrategies {
  constructor(authRepository, emailService, organizationRepository, leaveTypeRepository) {
    this.authRepository = authRepository;
    this.emailService = emailService;
    this.organizationRepository = organizationRepository;
    this.leaveTypeRepository = leaveTypeRepository;
  }

  async execute(userData) {
    // Request validation
    // checking
    console.log(userData,"userData=");
    const validatedData = validateCreateUser(userData); // Will throw an error if validation fails

    const auth = new User({
      username: validatedData.email,
      password: validatedData.password,
      email: validatedData.email,
      userType: validatedData.user_type,
      is_active: true
    });
    await auth.hashPassword();

    const checkEmailUnique = await this.authRepository.findByEmail({ email: validatedData.email });

    if (checkEmailUnique) {
      throw new Error("This User Alreday Exist!")
    } else {
      // Add user
      const savedUser = await this.authRepository.create(auth);

      // check user is exist or not
      if (savedUser) {
        // find role
        const findRole = await this.authRepository.findRole({ role_for: validatedData?.user_type });
        const userRoleData = {
          user_id: savedUser?.user_id,
          role_id: findRole?.role_id,
        };
        // Add user role
        const savedUserRole = await this.authRepository.createUserRole(userRoleData);
        if (savedUserRole) {
          const orgData = {
            org_name: '',
          };
          let allLeaves = await this.leaveTypeRepository.findLeaveTypes()
          let leave_type_ids = allLeaves
            ?.filter(it => it.leave_type_name === "Sanction Leave" || it.leave_type_name === "LOP")
            .map(it => it.leave_type_id);

          // console.log(allLeaves, "allleaves==", leave_type_ids);

          // Add organization
          const savedOrg = await this.organizationRepository.createOrganization(orgData, leave_type_ids);
          if (savedOrg) {
            const epmData = {
              first_name: validatedData?.first_name,
              last_name: validatedData?.last_name,
              user_id: savedUser?.user_id,
              org_id: savedOrg?.org_id,
              status: 'active',
              is_new_hire: false,
            };
            await this.authRepository.createEmployee(epmData);
          }
        }
      }

      // // formating response
      const formObject = UserFactory.toObject(savedUser);
      // // if (formObject.user_type !== 'admin' ) {
      // //   await this.emailService.sendWelcomeEmail(savedUser.email, savedUser.name);
      // // }
      return formObject;
    }
  }
}

module.exports = CreateUserStrategies;
