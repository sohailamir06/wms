import { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        // Connect when user logs in, disconnect on logout
        if (user) {
            const s = io('http://localhost:5000');

            s.on('connect', () => {
                // join room with user id for notifications
                if (user._id) s.emit('join', user._id);
            });

            s.on('notification', (msg) => {
                toast.success(msg);
            });

            setSocket(s);

            return () => {
                s.disconnect();
                setSocket(null);
            };
        } else {
            // if user is null, ensure socket disconnected
            if (socket) {
                socket.disconnect();
                setSocket(null);
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user]);

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
};
