'use client';

import { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/useDebounce'; // Assuming you have a debounce hook
import type { SearchedUser } from '@/types/api';

interface UserSearchInputProps {
  onUserSelect: (user: SearchedUser) => void;
}

export function UserSearchInput({ onUserSelect }: UserSearchInputProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<SearchedUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      setIsLoading(true);
      api.get(`/users?q=${encodeURIComponent(debouncedSearchTerm)}`)
        .then(response => {
          setResults(response.data.data || []);
        })
        .catch(error => {
          console.error('Error searching users:', error);
          setResults([]);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setResults([]);
    }
  }, [debouncedSearchTerm]);

  const handleSelectUser = (user: SearchedUser) => {
    console.log(user)
    setSearchTerm(user.email || ''); // or user.email
    onUserSelect(user);
    setShowResults(false);
    setResults([]);
  };

  return (
    <div className="relative">
      <Input
        placeholder="Rechercher par nom ou e-mail"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setShowResults(true);
        }}
        onBlur={() => setTimeout(() => setShowResults(false), 100)} // Delay to allow click on results
      />
      {showResults && (searchTerm.length > 0) && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
          {isLoading ? (
            <div className="p-2 text-sm text-gray-500">Recherche...</div>
          ) : results.length > 0 ? (
            results.map(user => (
              <div
                key={user.id}
                className="p-2 text-sm cursor-pointer hover:bg-gray-100"
                onMouseDown={() => handleSelectUser(user)} // Use onMouseDown to fire before onBlur
              >
                <div className="font-medium">{user.name}</div>
                <div className="text-xs text-gray-500">{user.email}</div>
              </div>
            ))
          ) : (
            <div className="p-2 text-sm text-gray-500">Aucun utilisateur trouvé.</div>
          )}
        </div>
      )}
    </div>
  );
}
