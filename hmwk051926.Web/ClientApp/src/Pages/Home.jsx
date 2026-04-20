import React from 'react';
import axios from 'axios';
import PersonRow from '../PersonRow';

class Home extends React.Component {
    state = {
        people: [],
        currentSearch: ''
    }
    componentDidMount = () => {
        this.refreshPeople();

    }
    refreshPeople = async () => {
        this.setState({ isLoading: true });
        const { data } = await axios.get('/api/people/getall');
        this.setState({ people: data });
    }
    onTextChange = e => {
        this.setState({ currentSearch: e.target.value });
    }
    onClearClick = () => {
        this.setState({ currentSearch: '' });
    }
    render() {
        const filteredPeople = this.state.people.filter(p => {
            const fullName = `${p.firstName} ${p.lastName}`.toLowerCase();
            return fullName.includes(this.state.currentSearch.toLowerCase());
        });
        return (
            <div className="container" style={{ marginTop: '60px' }}>
                <div style={{ backgroundColor: 'white', minHeight: '1000px', paddingTop: '10px' }}>
                    <div className="row"><div className="col-md-10">
                        <input type="text" onChange={this.onTextChange} className="form-control form-control-lg" placeholder="Search People" value={this.state.currentSearch} />
                    </div>
                        <div className="col-md-2">
                            <button className="btn btn-dark btn-lg w-100">Clear</button>
                        </div>
                    </div>
                    <div className="row mt-5">
                        <div className="col-md-12" style={{ marginBottom: '20px' }}>
                            <a href="/addperson" style={{ textDecoration: 'none' }}>
                                <button className="btn btn-success btn-lg w-100">Add Person</button>
                            </a>
                        </div>
                    </div>
                    <table className="table table-hover table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Age</th>
                                <th>Car Count</th>
                                <th>Add Car</th>
                                <th>Delete Cars</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.state.currentSearch && filteredPeople.map(p => <PersonRow
                                key={p.id}
                                person={p}
                            />)}
                            {!this.state.currentSearch && this.state.people.map(p => <PersonRow
                                key={p.id}
                                person={p}
                            />)}
                        </tbody>
                    </table>
                </div>
            </div>

        )
    }
}
export default Home