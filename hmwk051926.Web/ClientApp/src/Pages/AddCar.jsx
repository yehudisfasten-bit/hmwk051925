import React from 'react';
import axios from 'axios';
import withRouter from '../withRouter';

class AddCar extends React.Component {

    state = {
        person: {
            firstName: '',
            lastName: '',
            age: '',
            id: ''
        },
        car: {
            make: '',
            model: '',
            year: ''
        }
    }

    componentDidMount = async () => {
        const { data } = await axios.get(`/api/people/get?id=${this.props.params.id}`);
        this.setState({ person: data });
    }

    onTextChange = e => {
        const copy = { ...this.state.car };
        copy[e.target.name] = e.target.value;
        this.setState({ car: copy });
    }

    onSubmitClick = async () => {
        await axios.post('/api/people/addCar', { car: this.state.car, id: this.state.person.id });
        this.props.navigate('/');
    }

    render() {
        return (
            <div className="container" style={{ marginTop: 60 }}>
                <div style={{ minHeight: 1000, paddingTop: 200 }}>
                    <div className="row">
                        <div className="col-md-6 offset-md-3 card bg-light p-4">
                            <h2>Add a car for {this.state.person.firstName} {this.state.person.lastName}</h2>
                            <input type="text" onChange={this.onTextChange} className="form-control" name="make" placeholder="Make" value={this.state.car.make} />
                            <br />
                            <input type="text" onChange={this.onTextChange} className="form-control" name="model" placeholder="Model" value={this.state.car.model} />
                            <br />
                            <input type="text" onChange={this.onTextChange} className="form-control" name="year" placeholder="Year" value={this.state.car.year} />
                            <br />
                            <button onClick={this.onSubmitClick} className="btn btn-primary btn-lg btn-block">Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        )
    };
};

export default withRouter(AddCar);
