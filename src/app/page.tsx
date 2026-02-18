
"use client";

import { useState, useEffect, useMemo } from 'react';
import { Search, Trophy, User, ClipboardList, FileUp, AlertCircle, Medal, Trash2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { Runner, RaceResult, IndexData } from '@/lib/types';
import { parseRunnersCsv, parseResultsCsv, parseIndicesCsv } from '@/lib/csv-utils';

export default function RaceResultFinder() {
  const [runners, setRunners] = useState<Runner[]>([]);
  const [results, setResults] = useState<RaceResult[]>([]);
  const [indices, setIndices] = useState<IndexData[]>([]);
  const [searchBib, setSearchBib] = useState("");
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Temporary state for CSV import
  const [runnersInput, setRunnersInput] = useState("");
  const [resultsInput, setResultsInput] = useState("");
  const [indicesInput, setIndicesInput] = useState("");

  useEffect(() => {
    // Load default data for demo
    const defaultRunners = "Doe,John,101\nSmith,Alice,102\nBrown,Charlie,103\nGarcia,Maria,104\nWilson,David,105\nTaylor,Emma,106";
    const defaultResults = "Doe,John,00:45:12,City Run 10k,2023-10-12\nDoe,John,01:32:05,Half Marathon,2023-05-20\nSmith,Alice,00:38:50,City Run 10k,2023-10-12\nBrown,Charlie,00:52:10,Night Trail,2023-09-05\nGarcia,Maria,00:41:30,City Run 10k,2023-10-12\nWilson,David,00:48:00,City Run 10k,2023-10-12\nTaylor,Emma,00:35:15,City Run 10k,2023-10-12";
    const defaultIndices = "Doe,John,85\nSmith,Alice,92\nBrown,Charlie,78\nGarcia,Maria,88\nWilson,David,82\nTaylor,Emma,95";
    
    setRunners(parseRunnersCsv(defaultRunners));
    setResults(parseResultsCsv(defaultResults));
    setIndices(parseIndicesCsv(defaultIndices));
    setIsDataLoaded(true);
  }, []);

  const selectedRunner = useMemo(() => {
    if (!searchBib) return null;
    return runners.find(r => r.num_dossard === searchBib);
  }, [searchBib, runners]);

  const topFiveIndices = useMemo(() => {
    return [...indices]
      .sort((a, b) => parseFloat(b.indice) - parseFloat(a.indice))
      .slice(0, 5)
      .map(indexItem => {
        const runner = runners.find(r => r.id === indexItem.id);
        return {
          ...indexItem,
          num_dossard: runner?.num_dossard || "N/A"
        };
      });
  }, [indices, runners]);

  // New Memo for displaying only the last 5 results (filtered by runner if selected)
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

    // Keep only the 5 most recent
    return list.slice(0, 5);
  }, [results, runners, selectedRunner]);

  const handleImport = () => {
    if (runnersInput) setRunners(parseRunnersCsv(runnersInput));
    if (resultsInput) setResults(parseResultsCsv(resultsInput));
    if (indicesInput) setIndices(parseIndicesCsv(indicesInput));
    setIsDataLoaded(true);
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
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-body">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4 px-6 shadow-md border-b">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <Trophy className="h-8 w-8 text-accent" />
            <h1 className="text-2xl font-headline font-bold tracking-tight">RaceResult Finder</h1>
          </div>
          
          <div className="relative w-full md:w-60 flex items-center">
            <Search className="absolute left-3 h-5 w-5 text-primary/60" />
            <Input 
              placeholder="Dossard..." 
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
                  <DialogDescription>
                    Classement des coureurs par indice de performance décroissant.
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4">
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
                      {topFiveIndices.length > 0 ? (
                        topFiveIndices.map((item, index) => (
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
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border-none gap-2 flex-1 md:flex-none">
                  <FileUp className="h-4 w-4" />
                  Importer les fichiers
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Importation des 3 fichiers CSV</DialogTitle>
                  <DialogDescription>
                    Veuillez copier et coller le contenu de vos fichiers (Résultats, Coureurs et Indices).
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">1</Badge>
                      <label className="text-sm font-semibold">Fichier Coureurs (Nom, Prenom, Dossard)</label>
                    </div>
                    <Textarea 
                      placeholder="Exemple: Doe, John, 101" 
                      value={runnersInput} 
                      onChange={e => setRunnersInput(e.target.value)} 
                      className="h-24 font-mono text-xs focus:ring-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">2</Badge>
                      <label className="text-sm font-semibold">Fichier Résultats (Nom, Prenom, Temps, Course, Date)</label>
                    </div>
                    <Textarea 
                      placeholder="Exemple: Doe, John, 00:45:12, City Run, 2023-10-12" 
                      value={resultsInput} 
                      onChange={e => setResultsInput(e.target.value)} 
                      className="h-24 font-mono text-xs focus:ring-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">3</Badge>
                      <label className="text-sm font-semibold">Fichier Indices (Nom, Prenom, Indice)</label>
                    </div>
                    <Textarea 
                      placeholder="Exemple: Doe, John, 85" 
                      value={indicesInput} 
                      onChange={e => setIndicesInput(e.target.value)} 
                      className="h-24 font-mono text-xs focus:ring-accent"
                    />
                  </div>
                  <Button onClick={handleImport} className="w-full h-12 text-lg font-bold gap-2">
                    <FileUp className="h-5 w-5" />
                    Mettre à jour la base de données
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="bg-red-500/20 hover:bg-red-500/40 text-white border-none gap-2 flex-1 md:flex-none">
                  <Trash2 className="h-4 w-4" />
                  Supprimer les données
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Êtes-vous absolument sûr ?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Cette action supprimera définitivement toutes les données importées. Cette action est irréversible.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Annuler</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDeleteAll} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Confirmer la suppression
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
        {!isDataLoaded || (runners.length === 0 && results.length === 0 && indices.length === 0) ? (
          <div className="h-full flex items-center justify-center py-20">
             <div className="text-center space-y-4">
               <FileUp className="h-16 w-16 mx-auto text-muted-foreground opacity-50" />
               <p className="text-xl text-muted-foreground">Veuillez importer vos fichiers de données pour commencer.</p>
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column: Runner Summary & Index */}
            <div className="space-y-6">
              <Card className="border-t-4 border-t-primary shadow-lg overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4">
                  <div className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Profil Coureur</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  {selectedRunner ? (
                    <div className="space-y-4 animate-in zoom-in-95 duration-300">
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
                      <p className="text-muted-foreground italic">Saisissez un dossard pour afficher le profil</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Statistics Overview */}
              <Card className="shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <ClipboardList className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Stats Globales</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-muted/30 rounded-md">
                      <p className="text-xs text-muted-foreground uppercase font-bold">Coureurs</p>
                      <p className="text-2xl font-bold">{runners.length}</p>
                    </div>
                    <div className="p-3 bg-muted/30 rounded-md">
                      <p className="text-xs text-muted-foreground uppercase font-bold">Résultats</p>
                      <p className="text-2xl font-bold">{results.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Middle & Right Column: Results List */}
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
                    <CardDescription>Affiche les 5 résultats les plus récents par date décroissante</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead className="w-16">Dossard</TableHead>
                          <TableHead>Nom complet</TableHead>
                          <TableHead>Course</TableHead>
                          <TableHead>Date</TableHead>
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
                                className={`transition-all duration-300 ${isHighlighted ? 'bg-accent/30 hover:bg-accent/40 font-bold border-l-4 border-l-accent' : ''}`}
                              >
                                <TableCell>
                                  <Badge variant="outline" className={isHighlighted ? 'bg-accent border-accent-foreground' : ''}>
                                    {res.runner_num_dossard}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <span className={isHighlighted ? 'text-primary' : ''}>
                                    {res.prenom} {res.nom}
                                  </span>
                                </TableCell>
                                <TableCell className="text-muted-foreground font-medium">{res.nom_de_course}</TableCell>
                                <TableCell className="text-muted-foreground text-xs">{res.date.replaceAll('-', '/')}</TableCell>
                                <TableCell className="text-right font-mono font-semibold">{res.temps}</TableCell>
                              </TableRow>
                            );
                          })
                        ) : (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                              Aucun résultat trouvé.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* No match warning */}
              {searchBib && !selectedRunner && runners.length > 0 && (
                <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-lg flex items-center gap-3 animate-bounce">
                  <AlertCircle className="h-5 w-5 text-destructive" />
                  <p className="text-sm font-medium text-destructive">
                    Le dossard #{searchBib} n'est pas dans la liste des coureurs enregistrés.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer info */}
      <footer className="bg-muted/50 py-3 px-6 border-t mt-auto text-center">
         <p className="text-xs text-muted-foreground">RaceResult Finder &bull; Outil Speaker Expert &bull; &copy; 2024</p>
      </footer>
    </div>
  );
}
