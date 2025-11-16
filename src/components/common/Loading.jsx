import Lottie from 'lottie-react';
import LoadingLottie from '../../assets/lottie/loading.json'

const Loading = ({ height = 'h-screen' }) => {
    return (
        <div className={`flex justify-center items-center ${height}`}>
            <Lottie animationData={LoadingLottie} loop={true} />
        </div>
    );
}

export default Loading;