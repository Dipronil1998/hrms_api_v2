const OrganizationFactory = require('../factories/organization.factory');
const { validateCreateOrganizationAdminSchema } = require('../../schemas/organization.schema');
const User = require('../../../auth/entities/auth.entity');

class CreateOrganizationBasicInformationUseCase {
  constructor(organizationRepository, authRepository, leaveTypeRepository) {
    this.organizationRepository = organizationRepository;
    this.authRepository = authRepository;
    this.leaveTypeRepository = leaveTypeRepository;
  }

  async execute(organizationData, file, userData) {

    const validatedData = validateCreateOrganizationAdminSchema(organizationData);
    validatedData.date_of_org = validatedData?.date_of_org || null;
    validatedData.state = validatedData?.state || null;
    validatedData.user_type = "single"

    if (file) {
      validatedData.logo = file?.key?.split("/")[1];
      validatedData.path = process.env.S3_BUCKET_URL + "assets/";
    } else {
      validatedData.path = '';
      validatedData.logo = ''
    }

    validatedData.domain_authorization = validatedData.domain_authorization === 1;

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
      const savedUser = await this.authRepository.create(auth);

      if (savedUser) {
        const findRole = await this.authRepository.findRole({ role_for: validatedData?.user_type });
        const userRoleData = {
          user_id: savedUser?.user_id,
          role_id: findRole?.role_id,
        };

        const savedUserRole = await this.authRepository.createUserRole(userRoleData);


        if (savedUserRole) {

          const orgData = {
            org_name: validatedData.org_name,
            landline: validatedData.landline,
            phone: validatedData.phone,
            email: validatedData.email,
            domain_name: validatedData.domain_name,
            tan_no: validatedData.tan_no,
            pan: validatedData.pan,
            industry_type: validatedData.industry_type,
            registration_type: validatedData.registration_type,
            domain_authorization: true,
            date_of_org: validatedData.date_of_org,
            payment_type: validatedData.payment_type,
            address: validatedData.address,
            locality: validatedData.locality,
            city: validatedData.city,
            state: validatedData.state,
            country: validatedData.country,
            pincode: validatedData.pincode,
            landmark: validatedData.landmark,
            status: 'pending',
            logo: validatedData.logo,
            path: validatedData.path
          };


          const savedOrg = await this.organizationRepository.createOrganization(orgData);
          if (savedOrg) {
            let allLeaves = await this.leaveTypeRepository.findLeaveTypes()
            let leave_type_ids = allLeaves
              ?.filter(it => it.leave_type_name === "Sanction Leave" || it.leave_type_name === "LOP")
              .map(it => it.leave_type_id);

            const epmData = {
              first_name: validatedData?.first_name,
              last_name: validatedData?.last_name,
              user_id: savedUser?.user_id,
              org_id: savedOrg?.org_id,
              status: 'active',
              is_new_hire: false,
            };
            await this.authRepository.createEmployeeAdmin(epmData, leave_type_ids);
          }
        }
      }
    }

  }
}

module.exports = CreateOrganizationBasicInformationUseCase;
