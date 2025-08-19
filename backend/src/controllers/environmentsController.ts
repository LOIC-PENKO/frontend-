class EnvironmentsController {
    constructor(private dbService: any, private terraformService: any, private dockerService: any) {}

    async createEnvironment(req: any, res: any) {
        try {
            const environmentData = req.body;
            const environment = await this.dbService.saveEnvironment(environmentData);
            await this.terraformService.provisionResources(environment);
            await this.dockerService.deployApplication(environment);
            res.status(201).json(environment);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getEnvironments(req: any, res: any) {
        try {
            const environments = await this.dbService.getAllEnvironments();
            res.status(200).json(environments);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async deleteEnvironment(req: any, res: any) {
        try {
            const { id } = req.params;
            await this.dockerService.removeApplication(id);
            await this.terraformService.destroyResources(id);
            await this.dbService.deleteEnvironment(id);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateEnvironment(req: any, res: any) {
        try {
            const { id } = req.params;
            const updatedData = req.body;
            const updatedEnvironment = await this.dbService.updateEnvironment(id, updatedData);
            res.status(200).json(updatedEnvironment);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default EnvironmentsController;