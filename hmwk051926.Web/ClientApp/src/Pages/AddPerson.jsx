import React from 'react';
import axios from 'axios';
import withRouter from '../withRouter';

class AddPerson extends React.Component {

    state = {
        person: {
            firstName: '',
            lastName: '',
            age: ''
        }
    }

    onTextChange = e => {
        const copy = { ...this.state.person };
        copy[e.target.name] = e.target.value;
        this.setState({ person: copy });
    }

    onSubmitClick = async () => {
            await axios.post('/api/people/add', this.state.person);
            this.props.navigate('/');
    }

    render() {
        return (
            <div className="container" style={{ marginTop: 60 }}>
            <div style={{ minHeight: 1000, paddingTop: 200 }}>
                <div className="row">
                    <div className="col-md-6 offset-md-3 card bg-light p-4">
                        <h2>Add a New Person</h2>
                            <input type="text" onChange={this.onTextChange} className="form-control" name="firstName" placeholder="First Name" value={this.state.person.firstName} />
                        <br />
                            <input type="text" onChange={this.onTextChange} className="form-control" name="lastName" placeholder="Last Name" value={this.state.person.lastName} />
                        <br />
                            <input type="text" onChange={this.onTextChange} className="form-control" name="age" placeholder="Age" value={this.state.person.age} />
                        <br />
                        <button onClick={this.onSubmitClick} className="btn btn-primary btn-lg btn-block">Submit</button>
                    </div>
                </div>
            </div>
            </div>
        )
    };
};

export default withRouter(AddPerson);
