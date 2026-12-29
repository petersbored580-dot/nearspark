import { useState, useRef, useEffect } from 'react'
import longLogo from './assets/NearSPLong.png'
import { useNavigate } from 'react-router-dom'

//mui
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'

function SideNav() {
	//size controller
	const [navSize, setNavSize] = useState(10);   
	const drag = useRef(null);   
	const navigate = useNavigate();

	useEffect(() => {
		const page = document.documentElement;
		page.style.setProperty('--sidebar-width', `max(${navSize}vw, 200px)`);
		return () => page.style.removeProperty('--sidebar-width');
	}, [navSize]);
	
	const goToSaved = () => {
		navigate("/nearspark/saved")
	}
	
	const goToSearch = () => {
		navigate("/nearspark")
	}

	const goToOrganize = () => {
		navigate("/nearspark/organize")
	}

	const goToSettings = () => {
		navigate("/nearspark/settings")
	}

	const startDrag = (e) => {
		e.currentTarget.setPointerCapture(e.pointerId)
		drag.current = { x: e.clientX, size: navSize };
	};

	const onDrag = (e) => {
		if (!drag.current) return;
		const movedPercent = (e.clientX - drag.current.x) / window.innerWidth * 100;
		const newSize = drag.current.size + movedPercent;
		setNavSize(Math.min(15, Math.max(5, newSize)));
	};

	const stopDrag = () => {
		drag.current = null;
	};

	return (
		<div className="sidenav" style={{ width: `${navSize}%` }}>
				<img src={longLogo} alt="NearSpark" style={{ width: '100%' }} />
				<Button
					id="sidenavSize"
					style={{ touchAction: 'none' }}
					onPointerDown={startDrag}
					onPointerMove={onDrag}
					onPointerUp={stopDrag}
					onPointerCancel={stopDrag}
				>
					Placeholder Button
				</Button>
				<Button onClick={goToSearch}> Search </Button>
				<Button onClick={goToSaved}> Saved </Button>
				<Button onClick={goToOrganize}> Organize </Button>
				<Button onClick={goToSettings}> Settings </Button>
		</div>
	)
}

export default SideNav