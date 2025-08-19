export class Environment {
    id: string;
    name: string;
    status: string;
    configuration: object;

    constructor(id: string, name: string, status: string, configuration: object) {
        this.id = id;
        this.name = name;
        this.status = status;
        this.configuration = configuration;
    }
}