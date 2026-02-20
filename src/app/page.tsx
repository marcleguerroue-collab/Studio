
"use client";

import { useState, useEffect, useMemo } from 'react';
import { Search, Trophy, User, ClipboardList, FileUp, Medal, Trash2, Lock, LogOut, CheckCircle2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Runner, RaceResult, IndexData } from '@/lib/types';
import { parseRunnersCsv, parseResultsCsv, parseIndicesCsv } from '@/lib/csv-utils';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

export default function RaceResultFinder() {
  const { toast } = useToast();
  const [runners, setRunners] = useState<Runner[]>([]);
  const [results, setResults] = useState<RaceResult[]>([]);
  const [indices, setIndices] = useState<IndexData[]>([]);
  const [searchBib, setSearchBib] = useState("");
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Admin states
  const [isAdmin, setIsAdmin] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);

  // Temporary state for CSV import
  const [runnersInput, setRunnersInput] = useState("");
  const [resultsInput, setResultsInput] = useState("");
  const [indicesInput, setIndicesInput] = useState("");

  // Load data from localStorage on mount
  useEffect(() => {
    const savedRunners = localStorage.getItem('race_runners');
    const savedResults = localStorage.getItem('race_results');
    const savedIndices = localStorage.getItem('race_indices');

    if (savedRunners || savedResults || savedIndices) {
      if (savedRunners) setRunners(JSON.parse(savedRunners));
      if (savedResults) setResults(JSON.parse(savedResults));
      if (savedIndices) setIndices(JSON.parse(savedIndices));
      setIsDataLoaded(true);
    } else {
      // Demo data for initial load if nothing is saved
      const defaultRunners = "Doe,John,101\nSmith,Alice,102\nBrown,Charlie,103\nGarcia,Maria,104\nWilson,David,105\nTaylor,Emma,106";
      const defaultResults = "Doe,John,00:45:12,City Run 10k,2023-10-12\nDoe,John,01:32:05,Half Marathon,2023-05-20\nSmith,Alice,00:38:50,City Run 10k,2023-10-12\nBrown,Charlie,00:52:10,Night Trail,2023-09-05\nGarcia,Maria,00:41:30,City Run 10k,2023-10-12\nWilson,David,00:48:00,City Run 10k,2023-10-12\nTaylor,Emma,00:35:15,City Run 10k,2023-10-12";
      const defaultIndices = "Doe,John,85,m\nSmith,Alice,92,f\nBrown,Charlie,78,m\nGarcia,Maria,88,f\nWilson,David,82,m\nTaylor,Emma,95,f";
      
      setRunners(parseRunnersCsv(defaultRunners));
      setResults(parseResultsCsv(defaultResults));
      setIndices(parseIndicesCsv(defaultIndices));
      setIsDataLoaded(true);
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (isDataLoaded) {
      localStorage.setItem('race_runners', JSON.stringify(runners));
      localStorage.setItem('race_results', JSON.stringify(results));
      localStorage.setItem('race_indices', JSON.stringify(indices));
    }
  }, [runners, results, indices, isDataLoaded]);

  const handleAdminLogin = () => {
    if (passwordInput === "Sulniac56!") {
      setIsAdmin(true);
      setIsLoginDialogOpen(false);
      setPasswordInput("");
      toast({
        title: "Accès Administrateur",
        description: "Vous êtes maintenant connecté.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Mot de passe incorrect.",
      });
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    toast({
      description: "Vous avez été déconnecté.",
    });
  };

  const selectedRunner = useMemo(() => {
    if (!searchBib) return null;
    return runners.find(r => r.num_dossard === searchBib);
  }, [searchBib, runners]);

  const getTopFive = (gender: 'm' | 'f') => {
    return [...indices]
      .filter(item => item.sexe === gender)
      .sort((a, b) => parseFloat(b.indice) - parseFloat(a.indice))
      .slice(0, 5)
      .map(indexItem => {
        const runner = runners.find(r => r.id === indexItem.id);
        return {
          ...indexItem,
          num_dossard: runner?.num_dossard || "N/A"
        };
      });
  };

  const topFiveM = useMemo(() => getTopFive('m'), [indices, runners]);
  const topFiveF = useMemo(() => getTopFive('f'), [indices, runners]);

  const displayResults = useMemo(() => {
    let list = results.map(res => {
      const runner = runners.find(r => 
        r.nom.toLowerCase() === res.nom.toLowerCase() && 
        r.prenom.toLowerCase() === res.prenom.toLowerCase()
      );
      return { ...res, runner_num_dossard: runner?.num_dossard || "?" };
    });

    if (selectedRunner) {
      list = list.filter(res => 
        res.nom.toLowerCase() === selectedRunner.nom.toLowerCase() && 
        res.prenom.toLowerCase() === selectedRunner.prenom.toLowerCase()
      );
    }

    // Sort by date descending
    list.sort((a, b) => b.date.localeCompare(a.date));
    return list.slice(0, 5);
  }, [results, runners, selectedRunner]);

  const handleImport = () => {
    let importedCount = 0;
    if (runnersInput) { setRunners(parseRunnersCsv(runnersInput)); importedCount++; }
    if (resultsInput) { setResults(parseResultsCsv(resultsInput)); importedCount++; }
    if (indicesInput) { setIndices(parseIndicesCsv(indicesInput)); importedCount++; }
    
    if (importedCount > 0) {
      setIsDataLoaded(true);
      toast({
        title: "Importation réussie",
        description: "La base de données a été mise à jour avec succès.",
      });
    }
  };

  const handleDeleteAll = () => {
    setRunners([]);
    setResults([]);
    setIndices([]);
    setRunnersInput("");
    setResultsInput("");
    setIndicesInput("");
    setIsDataLoaded(false);
    setSearchBib("");
    
    // Clear localStorage
    localStorage.removeItem('race_runners');
    localStorage.removeItem('race_results');
    localStorage.removeItem('race_indices');

    toast({
      variant: "destructive",
      title: "Données supprimées",
      description: "Toutes les données ont été effacées définitivement.",
    });
  };

  const TopFiveTable = ({ data }: { data: any[] }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">Rang</TableHead>
          <TableHead>Coureur</TableHead>
          <TableHead>Dossard</TableHead>
          <TableHead className="text-right text-primary font-bold">Indice</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length > 0 ? (
          data.map((item, index) => (
            <TableRow key={item.id} className={index === 0 ? 'bg-accent/10' : ''}>
              <TableCell className="font-bold">
                {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `${index + 1}.`}
              </TableCell>
              <TableCell>{item.prenom} {item.nom}</TableCell>
              <TableCell><Badge variant="outline">#{item.num_dossard}</Badge></TableCell>
              <TableCell className="text-right font-black text-primary">{item.indice}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
              Aucune donnée disponible.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-body">
      <Toaster />
      {/* Header */}
      <header className="bg-[#3f51b5] text-white py-4 px-6 shadow-md border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-full p-1.5">
              <Trophy className="h-6 w-6 text-[#3f51b5]" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">RaceResult Finder</h1>
          </div>
          
          <div className="relative w-full md:w-80 flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Rechercher Dossard..." 
              className="pl-10 h-10 bg-white text-slate-900 border-none rounded-md"
              value={searchBib}
              onChange={(e) => setSearchBib(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" className="text-white hover:bg-white/10 gap-2">
                  <Medal className="h-4 w-4" />
                  Top 5 Indices
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-accent" />
                    Top 5 Meilleurs Indices
                  </DialogTitle>
                </DialogHeader>
                <Tabs defaultValue="men" className="mt-4">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="men">Masculin</TabsTrigger>
                    <TabsTrigger value="women">Féminin</TabsTrigger>
                  </TabsList>
                  <TabsContent value="men">
                    <TopFiveTable data={topFiveM} />
                  </TabsContent>
                  <TabsContent value="women">
                    <TopFiveTable data={topFiveF} />
                  </TabsContent>
                </Tabs>
              </DialogContent>
            </Dialog>

            {isAdmin ? (
              <div className="flex gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="text-white hover:bg-white/10 gap-2">
                      <FileUp className="h-4 w-4" />
                      Importer
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Mise à jour des fichiers</DialogTitle>
                      <DialogDescription>
                        Collez le contenu de vos fichiers CSV ci-dessous (Coureurs, Résultats, Indices).
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-6 py-4">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold">1. Coureurs (Nom, Prenom, Dossard)</label>
                        <Textarea placeholder="Nom, Prenom, Dossard" value={runnersInput} onChange={e => setRunnersInput(e.target.value)} className="h-24 font-mono text-xs" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold">2. Résultats (Nom, Prenom, Temps, Course, Date)</label>
                        <Textarea placeholder="Nom, Prenom, Temps, Course, Date" value={resultsInput} onChange={e => setResultsInput(e.target.value)} className="h-24 font-mono text-xs" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold">3. Indices (Nom, Prenom, Indice, Sexe[m/f])</label>
                        <Textarea placeholder="Nom, Prenom, Indice, Sexe" value={indicesInput} onChange={e => setIndicesInput(e.target.value)} className="h-24 font-mono text-xs" />
                      </div>
                      <Button onClick={handleImport} className="w-full h-12 text-lg font-bold gap-2">
                        <CheckCircle2 className="h-5 w-5" />
                        Confirmer l'importation
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" className="text-white hover:bg-white/10 gap-2">
                      <Trash2 className="h-4 w-4" />
                      Supprimer
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Suppression totale</AlertDialogTitle>
                      <AlertDialogDescription>Voulez-vous vraiment effacer toutes les données ? Cette action est irréversible.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Annuler</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDeleteAll} className="bg-destructive text-white hover:bg-destructive/90">Confirmer</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <Button variant="ghost" size="icon" onClick={handleLogout} className="text-white hover:bg-white/10">
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            ) : (
              <Dialog open={isLoginDialogOpen} onOpenChange={setIsLoginDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" className="text-white hover:bg-white/10 gap-2">
                    <Lock className="h-4 w-4" />
                    Admin
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-xs">
                  <DialogHeader>
                    <DialogTitle>Connexion Administrateur</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-2">
                    <Input 
                      type="password" 
                      placeholder="Mot de passe" 
                      value={passwordInput} 
                      onChange={(e) => setPasswordInput(e.target.value)} 
                      onKeyDown={(e) => e.key === 'Enter' && handleAdminLogin()}
                    />
                    <Button onClick={handleAdminLogin} className="w-full">Se connecter</Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-6 space-y-6">
        {!isDataLoaded || (runners.length === 0 && results.length === 0 && indices.length === 0) ? (
          <div className="h-full flex items-center justify-center py-20">
             <div className="text-center space-y-4">
               <FileUp className="h-16 w-16 mx-auto text-slate-300" />
               <p className="text-xl text-slate-500">La base de données est vide. Connectez-vous en Admin pour importer des fichiers.</p>
             </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Global Stats - Full Width */}
            <Card className="shadow-sm border-none bg-white">
              <CardHeader className="pb-2 border-l-4 border-l-[#3f51b5] py-4">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-[#3f51b5]" />
                  <CardTitle className="text-sm font-semibold text-slate-900">Statistiques Globales</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="p-6 bg-slate-50 rounded-lg">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Total Coureurs</p>
                  <p className="text-5xl font-bold text-[#3f51b5]">{runners.length}</p>
                </div>
              </CardContent>
            </Card>

            {/* Runner Profile - Full Width */}
            <Card className="shadow-sm border-none bg-white">
              <CardHeader className="pb-2 border-l-4 border-l-[#3f51b5] py-4">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-[#3f51b5]" />
                  <CardTitle className="text-sm font-semibold text-slate-900">Profil Coureur</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-2 pb-12">
                {selectedRunner ? (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-3xl font-bold text-slate-900">{selectedRunner.prenom} {selectedRunner.nom}</p>
                        <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mt-1">Dossard #{selectedRunner.num_dossard}</p>
                      </div>
                      <div className="bg-[#3f51b5] h-16 w-16 rounded-full flex items-center justify-center shadow-lg">
                         <span className="text-white font-bold text-2xl">{selectedRunner.num_dossard}</span>
                      </div>
                    </div>
                    
                    {indices.find(ind => ind.id === selectedRunner.id) && (
                      <div className="bg-[#3f51b5]/5 p-6 rounded-lg border border-[#3f51b5]/10 max-w-xs">
                        <p className="text-[10px] text-[#3f51b5]/60 uppercase font-bold tracking-widest">Indice de Performance</p>
                        <p className="text-5xl font-bold text-[#3f51b5] mt-1">
                          {indices.find(ind => ind.id === selectedRunner.id)?.indice}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <Search className="h-12 w-12 mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-400 text-sm italic">Entrez un numéro de dossard pour voir les détails</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 5 Derniers Résultats - Full Width Table */}
            <Card className="shadow-sm border-none bg-white overflow-hidden">
              <CardHeader className="py-6 px-6">
                <div>
                  <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    5 Derniers Résultats
                    {selectedRunner && (
                      <Badge className="bg-[#3f51b5] text-white hover:bg-[#3f51b5]/90 border-none ml-2">
                        {selectedRunner.prenom} {selectedRunner.nom}
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription className="text-slate-400 text-xs mt-1">
                    Affichage des dernières performances par date décroissante.
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-slate-50 border-y">
                      <TableRow>
                        <TableHead className="w-24 px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Dossard</TableHead>
                        <TableHead className="px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Coureur</TableHead>
                        <TableHead className="px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Course</TableHead>
                        <TableHead className="px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Date (AAAA/MM/JJ)</TableHead>
                        <TableHead className="px-6 text-right text-[11px] font-bold text-slate-500 uppercase tracking-wider">Temps</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {displayResults.length > 0 ? (
                        displayResults.map((res) => {
                          const isHighlighted = selectedRunner && (selectedRunner.nom.toLowerCase() === res.nom.toLowerCase() && selectedRunner.prenom.toLowerCase() === res.prenom.toLowerCase());

                          return (
                            <TableRow 
                              key={res.id} 
                              className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${isHighlighted ? 'bg-[#3f51b5]/5' : ''}`}
                            >
                              <TableCell className="px-6 py-4">
                                <Badge variant="outline" className="text-slate-600 font-medium">
                                  {res.runner_num_dossard}
                                </Badge>
                              </TableCell>
                              <TableCell className="px-6 py-4 text-sm text-slate-700">
                                {res.prenom} {res.nom}
                              </TableCell>
                              <TableCell className="px-6 py-4 text-sm text-slate-500">{res.nom_de_course}</TableCell>
                              <TableCell className="px-6 py-4 text-xs text-slate-400 font-mono">
                                {res.date.replaceAll('-', '/')}
                              </TableCell>
                              <TableCell className="px-6 py-4 text-right font-mono font-bold text-[#3f51b5]">
                                {res.temps}
                              </TableCell>
                            </TableRow>
                          );
                        })
                      ) : (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-20 text-slate-400 text-sm">
                            Aucun résultat ne correspond à la recherche.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      <footer className="bg-transparent py-8 px-6 text-center">
         <p className="text-[11px] text-slate-400 font-medium tracking-widest uppercase">
           RaceResult Finder &bull; Outil Speaker Officiel &bull; &copy; 2024
         </p>
      </footer>
    </div>
  );
}
