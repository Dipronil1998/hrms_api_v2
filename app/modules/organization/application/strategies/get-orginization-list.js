
class GetOrganizationList {
    constructor(organizationRepository, queryParams) {
        this.organizationRepository = organizationRepository;
    }

    async execute(userData,queryParams) {
        const getOrganizations = await this.organizationRepository.getOrganizationLists(queryParams);

        return getOrganizations
    }
}

module.exports = GetOrganizationList;
