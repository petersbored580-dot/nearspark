import React from 'react';
import axios from 'axios';

import "./saved.css"
import Card from '@mui/material/Card';
import AddIcon from '@mui/icons-material/Add';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const addCard = () => {

}

class Saved extends React.Component {
    state = {
        cards: [],
        createOnline: false,
        createOpen: false,
        createStartDate: new Date(),
        createLocation: "",
        createLocationQuery: "",
        createLocationResults: [],
    };

    handleCreateOpen = () => this.setState({ createOpen: true });
    handleCreateClose = () =>
    this.setState({
        createOpen: false,
        createLocation: "",
        createLocationQuery: "",
        createLocationResults: [],
        createOnline: false,
        createStartDate: new Date(),
    });
    handleCreateDate = (date) => this.setState({ createStartDate: date });
    
    //photon stuff
    componentDidUpdate(prevProps, prevState) {
        if (prevState.createLocationQuery !== this.state.createLocationQuery) {
        this.cancel();
        this.search();
        }
    }

    componentWillUnmount() {
        this.cancel();
    }

    cancel() {
        clearTimeout(this.timer);
        this.controller?.abort();

    }


    handleCreateSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const { createOnline, createLocation, createStartDate } = this.state;

        try {
            const res = await axios.post('http://localhost:8000/wel/', {
            name: formData.get('opName'),
            online: createOnline,
            location: createOnline ? '' : createLocation,
            occuring: createStartDate.toISOString(),
            });
            this.setState((state) => ({ cards: [...state.cards, res.data] }));
            this.handleCreateClose();
        } catch (err) {
            console.error(err.response?.data || err);
        }
    };

    search() {
        const { createLocationQuery } = this.state;
        if (createLocationQuery.length < 3) {
        this.setState({ createLocationResults: [] });
        return;
        }
        this.controller = new AbortController();
        const { signal } = this.controller;
        this.timer = setTimeout(async () => {
        try {
            const res = await fetch(
            `https://photon.komoot.io/api/?q=${encodeURIComponent(createLocationQuery)}&limit=5`,
            { signal }
            );
            if (!res.ok) return;
            const data = await res.json();
            this.setState({ createLocationResults: data.features });
        } catch (err) {
            if (err.name !== "AbortError") console.error(err);
        }
        }, 400);
    }

    componentDidMount() {
        axios.get('http://localhost:8000/wel/')
            .then(res => this.setState({ cards: res.data }))
            .catch(err => console.error(err));
    }
    render() {
        return (
            <>
                <div id="newButton">
                    <IconButton aria-label="new" onClick={this.handleCreateOpen}>
                        <AddIcon></AddIcon>
                    </IconButton>
                    <Dialog open={this.state.createOpen} onClose={this.handleCreateClose}>
                        <DialogTitle>New Opportunity</DialogTitle>
                        <DialogContent>
                        <DialogContentText>
                            Make a new opportunity
                        </DialogContentText>
                        <form onSubmit={this.handleCreateSubmit} id="subscription-form">
                            <TextField autoFocus required margin="dense" name="opName" label="Name" type="name" fullWidth variant="standard"/>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                    checked={this.state.createOnline}
                                    onChange={(e) => this.setState({ createOnline: e.target.checked })}
                                    />
                                }
                                label="Online"
                            />
                            <DatePicker
                                onChange={this.handleCreateDate}
                                showTimeSelect
                                dateFormat="MM/dd/yyyy h:mm aa"
                                selected={this.state.createStartDate}
                                isClearable
                                customInput={<TextField label="Date Occurring" variant="standard" margin="dense" fullWidth />}
                                popperProps={{ strategy: 'fixed' }}
                            />
                            <input
                            value={this.state.createLocationQuery}
                            onChange={(e) => this.setState({ createLocationQuery: e.target.value })}
                            placeholder="Search address or area"
                            />
                            {this.state.createLocation && <p>Selected: {this.state.createLocation}</p>}
                            <ul>
                            {this.state.createLocationResults.map((r, i) => {
                                const p = r.properties;
                                const label = [
                                p.name,
                                [p.housenumber, p.street].filter(Boolean).join(" "),
                                p.city,
                                p.state,
                                p.country,
                                ]
                                .filter(Boolean)
                                .join(", ");
                                return (
                                <li key={i}>
                                    <button
                                    type="button"
                                    onClick={() =>
                                        this.setState({
                                        createLocation: label,
                                        createLocationQuery: "",
                                        createLocationResults: [],
                                        })
                                    }
                                    >
                                    {label}
                                    </button>
                                </li>
                                );
                            })}
                            </ul>
                        </form>
                        </DialogContent>
                        <DialogActions>
                        <Button onClick={this.handleCreateClose}>Cancel</Button>
                        <Button type="submit" form="subscription-form">
                            Create
                        </Button>
                        </DialogActions>
                    </Dialog>
                </div>
                <div className="opCardList">
                    {this.state.cards.map(card => (
                        <Card key={card.id} sx={{ mb: 2 }} className="opCard">
                            <CardContent>
                                <h2>{card.name}</h2>
                                <p>{
                                card.online ? 'Online' : `In Person : ${card.location || 'No Location'}`}</p>
                                <p>{new Date(card.occuring).toLocaleString([], {year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'})}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </>
        );
    }
}

export default Saved;