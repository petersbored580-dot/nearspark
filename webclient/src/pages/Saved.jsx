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
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import DisplayError from '@/components/displayError';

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
        error: null,
        deleteAlert: false,
        editId: null,
        editName: "",
    };

    handleCreateOpen = () => this.setState({ createOpen: true, editName: "" });
    handleCreateClose = () =>
    this.setState({
        createOpen: false,
        createLocation: "",
        createLocationQuery: "",
        createLocationResults: [],
        createOnline: false,
        createStartDate: new Date(),
    });
    handleEditOpen = (card) => this.setState({
        createOpen: true,
        editId: card.id,
        editName: card.name,
        createOnline: card.online,
        createLocation: card.location || "",
        createStartDate: card.occuring ? new Date(card.occuring) : null,
    });
    handleDeleteOpen = (id) => this.setState({ deleteAlert: true, deleteId: id });
    handleDeleteClose = () => this.setState({deleteAlert: false});
    handleCreateDate = (date) => this.setState({ createStartDate: date });
    
    //photon stuff
    componentDidUpdate(prevProps, prevState) {
        if (prevState.createLocationQuery !== this.state.createLocationQuery) {
        this.cancel();
        this.searchPhoton();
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
            const { editId } = this.state;
            const body = {
                name: formData.get('opName'),
                online: createOnline,
                location: createOnline ? '' : createLocation,
                occuring: createStartDate?.toISOString() ?? null,
            };
            const res = editId !== null
                ? await axios.patch(`http://localhost:8000/wel/${editId}/`, body)
                : await axios.post('http://localhost:8000/wel/', body);
            this.setState((state) => ({
                cards: editId !== null
                    ? state.cards.map(c => c.id === editId ? res.data : c)
                    : [...state.cards, res.data],
            }));
            this.handleCreateClose();
        } catch (err) {
            const data = err.response?.data;
            this.setState({ error: data ? JSON.stringify(data) : err.message });
        }
    };


    createDelete = async () => {
        const { deleteId } = this.state;
        try {
            await axios.delete(`http://localhost:8000/wel/${deleteId}/`);
            this.setState((state) => ({ cards: state.cards.filter(c => c.id !== deleteId) }));
            this.handleDeleteClose();
        } catch (err) {
            this.setState({ error: err.message });
        }
    };

    searchPhoton() {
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
                <DisplayError message={this.state.error} />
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
                            <TextField autoFocus required margin="dense" name="opName" label="Name" type="name" fullWidth variant="standard" defaultValue={this.state.editName}/>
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
                            <p>{card.online ? 'Online' : `In Person : ${card.location || 'No Location'}`}</p>

                            {card.occuring && (
                                <p>{new Date(card.occuring).toLocaleString([], {
                                    year: 'numeric', month: 'short', day: 'numeric',
                                    hour: '2-digit', minute: '2-digit'
                                })}</p>
                            )}

                            <IconButton onClick={() => this.handleDeleteOpen(card.id)}><DeleteIcon /></IconButton>
                            <IconButton onClick={() => this.handleEditOpen(card)}><EditIcon /></IconButton>
                        </CardContent>
                        </Card>
                    ))}
                    <Dialog open={this.state.deleteAlert} onClose={this.handleDeleteClose}>
                        <DialogTitle>Are you sure?</DialogTitle>
                        <DialogContent>
                            <DialogContentText>Your deleting this card.</DialogContentText>
                            <Button onClick={this.handleDeleteClose}>Cancel</Button> 
                            <Button color="error" onClick={this.createDelete}>Delete</Button>
                        </DialogContent>
                    </Dialog>
                </div>
            </>
        );
    }
}

export default Saved;