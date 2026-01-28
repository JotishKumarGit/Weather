import { useState, useEffect } from "react";
import axios from 'axios';

function ListRepo() {

    // repo api :- curl https://api.github.com/users/octocat/repos

    const [list, setList] = useState([]);

    const getRepo = async () => {
        try {
            let response = await axios.get('https://api.github.com/users/JotishKumarGit/repos');
            setList(response.data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getRepo();
    }, []);

    return (
        <>
            <div className="container-fluid py-5">
                <div className="container px-2">
                    <div className="row">
                        <div className="col-md-12">
                            <h2 className="text-center">GitHub Repo List</h2>
                            <table className="table table-striped">
                                <thead>
                                    <tr>
                                        <th scope="col">#</th>
                                        <th scope="col">Repo Name</th>
                                        <th scope="col">Technology</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {list.map((repo, index) => (
                                        <tr key={repo.id}>
                                            <th scope="row">{index + 1}</th>
                                            <td>{repo.name}</td>
                                            <td> {repo.language}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListRepo;

