
class GetLWFUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute() {
    const findLwf = await this.adminRepository.getESI();
    return findLwf;
  }
}

module.exports = GetLWFUseCase;
