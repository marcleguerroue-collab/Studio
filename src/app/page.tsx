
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

  useEffect(() => {
    // Demo data for initial load
    const defaultRunners = "Doe,John,101\nSmith,Alice,102\nBrown,Charlie,103\nGarcia,Maria,104\nWilson,David,105\nTaylor,Emma,106";
    const defaultResults = "Doe,John,00:45:12,City Run 10k,2023-10-12\nDoe,John,01:32:05,Half Marathon,2023-05-20\nSmith,Alice,00:38:50,City Run 10k,2023-10-12\nBrown,Charlie,00:52:10,Night Trail,2023-09-05\nGarcia,Maria,00:41:30,City Run 10k,2023-10-12\nWilson,David,00:48:00,City Run 10k,2023-10-12\nTaylor,Emma,00:35:15,City Run 10k,2023-10-12";
    const defaultIndices = "Doe,John,85,m\nSmith,Alice,92,f\nBrown,Charlie,78,m\nGarcia,Maria,88,f\nWilson,David,82,m\nTaylor,Emma,95,f";
    
    setRunners(parseRunnersCsv(defaultRunners));
    setResults(parseResultsCsv(defaultResults));
    setIndices(parseIndicesCsv(defaultIndices));
    setIsDataLoaded(true);
  }, []);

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

    // Sort by date descending and take only the last 5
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
    <div className="min-h-screen flex flex-col bg-background font-body">
      <Toaster />
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4 px-6 shadow-md border-b">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <Trophy className="h-8 w-8 text-accent" />
            <h1 className="text-2xl font-bold tracking-tight">RaceResult Finder</h1>
          </div>
          
          <div className="relative w-full md:w-60 flex items-center">
            <Search className="absolute left-3 h-5 w-5 text-primary/60" />
            <Input 
              placeholder="Rechercher Dossard..." 
              className="pl-10 h-10 bg-white text-foreground border-none shadow-inner"
              value={searchBib}
              onChange={(e) => setSearchBib(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border-none gap-2 flex-1 md:flex-none">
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
              <>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border-none gap-2 flex-1 md:flex-none">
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
                    <Button variant="destructive" className="bg-red-500/20 hover:bg-red-500/40 text-white border-none gap-2 flex-1 md:flex-none">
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
              </>
            ) : (
              <Dialog open={isLoginDialogOpen} onOpenChange={setIsLoginDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border-none gap-2">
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
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8">
        {!isDataLoaded || (runners.length === 0 && results.length === 0 && indices.length === 0) ? (
          <div className="h-full flex items-center justify-center py-20">
             <div className="text-center space-y-4">
               <FileUp className="h-16 w-16 mx-auto text-muted-foreground opacity-30" />
               <p className="text-xl text-muted-foreground">La base de données est vide. Connectez-vous en Admin pour importer des fichiers.</p>
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-6">
              {/* Global Stats moved up */}
              <Card className="shadow-lg border-l-4 border-l-primary">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Statistiques Globales</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-primary/5 rounded-md border border-primary/10">
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Total Coureurs</p>
                    <p className="text-4xl font-black text-primary">{runners.length}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Runner Profile below Stats */}
              <Card className="border-t-4 border-t-primary shadow-lg overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4">
                  <div className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Profil Coureur</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  {selectedRunner ? (
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-2xl font-bold text-primary">{selectedRunner.prenom} {selectedRunner.nom}</p>
                          <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mt-1">Dossard #{selectedRunner.num_dossard}</p>
                        </div>
                        <div className="bg-accent h-12 w-12 rounded-full flex items-center justify-center shadow-md">
                           <span className="text-accent-foreground font-black text-xl">{selectedRunner.num_dossard}</span>
                        </div>
                      </div>
                      
                      {indices.find(ind => ind.id === selectedRunner.id) && (
                        <div className="bg-primary/5 p-4 rounded-lg border border-primary/10 mt-6">
                          <p className="text-xs text-primary/60 uppercase font-bold">Indice de Performance</p>
                          <p className="text-4xl font-black text-primary mt-1">
                            {indices.find(ind => ind.id === selectedRunner.id)?.indice}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Search className="h-10 w-10 mx-auto text-muted-foreground/30 mb-2" />
                      <p className="text-muted-foreground italic">Entrez un numéro de dossard pour voir les détails</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <Card className="shadow-xl border-none">
                <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                       5 Derniers Résultats
                       {selectedRunner && (
                         <Badge className="bg-accent text-accent-foreground border-none">
                           Focus: {selectedRunner.prenom} {selectedRunner.nom}
                         </Badge>
                       )}
                    </CardTitle>
                    <CardDescription>
                      Affichage des dernières performances par date décroissante.
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead className="w-16">Dossard</TableHead>
                          <TableHead>Coureur</TableHead>
                          <TableHead>Course</TableHead>
                          <TableHead>Date (AAAA/MM/JJ)</TableHead>
                          <TableHead className="text-right">Temps</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {displayResults.length > 0 ? (
                          displayResults.map((res) => {
                            const isHighlighted = selectedRunner && (selectedRunner.nom.toLowerCase() === res.nom.toLowerCase() && selectedRunner.prenom.toLowerCase() === res.prenom.toLowerCase());

                            return (
                              <TableRow 
                                key={res.id} 
                                className={`transition-all duration-200 ${isHighlighted ? 'bg-accent/20 hover:bg-accent/30 font-bold border-l-4 border-l-accent' : ''}`}
                              >
                                <TableCell>
                                  <Badge variant="outline" className={isHighlighted ? 'bg-accent border-accent-foreground font-black' : ''}>
                                    {res.runner_num_dossard}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <span className={isHighlighted ? 'text-primary' : ''}>
                                    {res.prenom} {res.nom}
                                  </span>
                                </TableCell>
                                <TableCell className="text-muted-foreground font-medium">{res.nom_de_course}</TableCell>
                                <TableCell className="text-muted-foreground text-xs font-mono">
                                  {res.date.replaceAll('-', '/')}
                                </TableCell>
                                <TableCell className="text-right font-mono font-bold text-primary">{res.temps}</TableCell>
                              </TableRow>
                            );
                          })
                        ) : (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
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
          </div>
        )}
      </main>

      <footer className="bg-muted/50 py-4 px-6 border-t mt-auto text-center">
         <p className="text-xs text-muted-foreground font-medium tracking-wide">RaceResult Finder &bull; Outil Speaker Officiel &bull; &copy; 2024</p>
      </footer>
    </div>
  );
}
