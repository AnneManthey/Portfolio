export interface ProjectInterface {
    name: string;
    number: number;
    skills: {
        src: string,
        name: string;
    }[];
    src: string;
    about: string;
    github: string;
    link: string;
    inProgress?: boolean;
}
