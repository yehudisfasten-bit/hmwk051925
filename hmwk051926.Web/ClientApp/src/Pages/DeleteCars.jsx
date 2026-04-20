import React from 'react';
import axios from 'axios';
import withRouter from '../withRouter';
import CarRow from '../CarRow';

class DeleteCars extends React.Component {

    state = {
        cars: []
    }
    componentDidMount = () => {
        this.refreshCars();

    }



    refreshCars = async () => {
        const { data } = await axios.get(`/api/people/getCars?id=${this.props.params.id}`);
        this.setState({ cars: data });
    }
    onSubmitClick = async () => {
        await axios.post('/api/people/deleteAllCars', { id: this.props.params.id});
        this.props.navigate('/');
    }

    render() {
        return (
            <div className="container" style={{ marginTop: '60px' }} >
                <div style={{ backgroundColor: 'white', minHeight: '1000px', paddingTop: '10px' }}>
                    <div className="row">
                        <div className="col-md-10">
                            <input type="text" className="form-control form-control-lg" placeholder="Search Cars" value="" />
                        </div>
                        <div className="col-md-2">
                            <button className="btn btn-dark btn-lg w-100">Clear</button>
                        </div>
                    </div>
                    <div className="row mt-5">
                        <div className="col-md-12">
                            <table className="table table-hover table-striped table-bordered">
                                <thead>
                                    <tr>
                                        <th>Make</th>
                                        <th>Model</th>
                                        <th>Year</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {this.state.cars.map(c => <CarRow
                                        key={c.id}
                                        car={c}
                                    />)}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <h3>Are you sure you want to delete all of these cars?</h3>
                        </div>
                    <div className="col-md-6" style={{marginTop: '20px'}}>
                        <a href="/" style={{ textDecoration: 'none' }}><button className="btn btn-primary btn-lg w-100">No</button></a>
                        </div>
                    <div className="col-md-6" style={{marginTop: '20px'}}><button onClick={this.onSubmitClick} className="btn btn-danger btn-lg w-100">Yes</button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

export default withRouter(DeleteCars)