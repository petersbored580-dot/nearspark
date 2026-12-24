import React from 'react';
import axios from 'axios';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

class Saved extends React.Component {
    state = {
        cards: [],
    };

    componentDidMount() {
        axios.get('http://localhost:8000/wel/')
            .then(res => this.setState({ cards: res.data }))
            .catch(err => console.error(err));
    }

    render() {
        return (
            <div>
                {this.state.cards.map(card => (
                    <Card key={card.id} sx={{ mb: 2 }}>
                        <CardContent>
                            <h2>{card.name}</h2>
                            <p>{card.online ? 'Online' : card.location}</p>
                            <p>{new Date(card.occuring).toLocaleString()}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    }
}

export default Saved;