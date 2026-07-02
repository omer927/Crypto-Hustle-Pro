const CoinInfo = ({ id, image, name, symbol, price }) => {
	return (
		<div>
			<ul>
				{price ? ( // rendering only if API call actually returned us data
					<li className="main-list">
						<img className="icons" src={image} alt={`Small icon for ${name} crypto coin`} />
						{name}
						{price != null ? ` $${price} USD` : null}
					</li>
				) : null}
			</ul>
		</div>
	);
};

export default CoinInfo;
