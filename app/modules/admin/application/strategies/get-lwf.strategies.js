

class GetLWFUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute() {
    const findLwf = await this.adminRepository.getLWF();
    return findLwf;
  }
}

module.exports = GetLWFUseCase;

