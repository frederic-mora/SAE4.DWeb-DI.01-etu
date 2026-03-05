import Team from '../ui/Team';

import { useLoaderData } from 'react-router-dom';
import {fetchOurTeams} from '../lib/loaders.js';

export async function loader({params}){
    const ourteams = await fetchOurTeams(params.teamName);
    return ourteams;
}   

export default function OurTeams(){
    
    const data = useLoaderData();
    
    return (
        <section>
            <Team {...data}  />
        </section>
    );
}  