import axios from "axios"
import express,{type Request,type Response, type NextFunction} from "express"
import cors from "cors"

type Team = {

 id: number

 name: string

 city: string

 titles: number

}

let teams: Team[] = [

 { id: 1, name: "Lakers", city: "Los Angeles", titles: 17 },

 { id: 2, name: "Celtics", city: "Boston", titles: 17 },

];

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/teams",(req: Request, res: Response) => {
    res.status(200).json(teams);
})

app.get("/teams/:id",(req:Request, res:Response)=>{
    const newId = Number(req.params.id);
    const realTeam = teams.find((p)=>p.id===newId);

    return realTeam ? res.status(200).json(realTeam) : res.status(404).json({error:"Team not found"});
})

app.post("/teams",(req:Request, res:Response)=>{
    try{
        const newTeam: Team = {
        id: Date.now(),
        ...req.body,
        };

        teams.push(newTeam);
        res.status(201).json(newTeam);
    }catch(err:any){
        res.status(500).json({error:"Error when creating team",detail:err.message})
    }
})

app.delete("/teams/:id",(req:Request,res:Response)=>{
    try {
    const newId = Number(req.params.id);
    const exists = teams.some((p) => p.id === newId);

    if (!exists)
      return res.status(404).json({ error: "Team not found" });

    teams = teams.filter((p) => p.id !== newId);

    res.json({ message: "Team removed" });
  } catch (err: any) {
    res
      .status(500)
      .json({ error: "Error removing team", detail: err.message });
  } 
})

app.listen(port, () => console.log("Servidor en http://localhost:3000"));

const testApi = () =>{
    getTeams();
    postTeam("asd","sfasf",3);
    getTeams();
    deleteTeam(1);
    getTeams();
}

const getTeams = async () => {
    const teams = await axios.get<Team[]>("http://localhost:3000/teams");

    console.log(teams.data);
};

const postTeam = async (name:string, city:string, titles:number) =>{
    const teamsList = await axios.post<Team>(`http://localhost:3000/teams`,{
        name,
        city,
        titles
    });

    return {name,city,titles};
}

const deleteTeam = async (id:number) => {
    const teamRemoved = await axios.delete<Team>(`http://localhost:3000/teams/${id}`);
    return teamRemoved.data;
}

setTimeout(()=>{testApi()},1000);
