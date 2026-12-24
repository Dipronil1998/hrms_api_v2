const EmailService = require("../../../../infrastructure/services/email.service");

class UpdateOrganizationStatus {
    constructor(organizationRepository) {
        
        this.organizationRepository = organizationRepository;
        this.emailService = new EmailService();
    }

    
    async execute(org_id, status) {
        const updateOrganizations = await this.organizationRepository.updateOrganizationsStatus(org_id, status);
        const getInfo = await this.organizationRepository.findById(org_id);
        console.log(getInfo,"getInfo");
        
        if(updateOrganizations.status === 'approved'){
            await this.emailService.sendApprovalEmail(getInfo.email)
        } else if(updateOrganizations.status === 'rejected'){
            await this.emailService.sendRejectionEmail(getInfo.email)
        }
        return true
    }
}

module.exports = UpdateOrganizationStatus;
