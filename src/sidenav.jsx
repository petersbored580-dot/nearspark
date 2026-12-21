import { useState } from 'react'
import { useRef } from 'react';
import longLogo from './assets/NearSPLong.png'


function SideNav() {
	//size controller
	const [navSize, setNavSize] = useState(10);   
	const drag = useRef(null);                    

	const startDrag = (e) => {
		e.currentTarget.setPointerCapture(e.pointerId)
		drag.current = { x: e.clientX, size: navSize };
	};

	const onDrag = (e) => {
		if (!drag.current) return;
		const movedPercent = (e.clientX - drag.current.x) / window.innerWidth * 100;
		const newSize = drag.current.size + movedPercent;
		setNavSize(Math.min(13, Math.max(3, newSize)));
	};

	const stopDrag = () => {
		drag.current = null;
	};

	return (
		<div className="sidenav" style={{ width: `${navSize}%` }}>
			<img src={longLogo} alt="NearSpark" style={{ width: '100%' }} />
			<button
				id="sidenavSize"
				style={{ touchAction: 'none' }}
				onPointerDown={startDrag}
				onPointerMove={onDrag}
				onPointerUp={stopDrag}
				onPointerCancel={stopDrag}
			>
				Placeholder Button
			</button>
		</div>
	)
}

export default SideNav